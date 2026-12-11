const https = require('https');

function flattenParams(obj, prefix) {
  const result = {};
  for (const key of Object.keys(obj)) {
    const fullKey = prefix ? prefix + '[' + key + ']' : key;
    const val = obj[key];
    if (Array.isArray(val)) {
      val.forEach((item, i) => {
        if (typeof item === 'object' && item !== null) {
          Object.assign(result, flattenParams(item, fullKey + '[' + i + ']'));
        } else {
          result[fullKey + '[' + i + ']'] = item;
        }
      });
    } else if (typeof val === 'object' && val !== null) {
      Object.assign(result, flattenParams(val, fullKey));
    } else {
      result[fullKey] = String(val);
    }
  }
  return result;
}

function stripeRequest(method, path, params, secretKey) {
  const flat = params ? flattenParams(params) : {};
  const encoded = Object.keys(flat).map(k => encodeURIComponent(k) + '=' + encodeURIComponent(flat[k])).join('&');
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.stripe.com',
      path: '/v1' + path,
      method,
      headers: {
        'Authorization': 'Bearer ' + secretKey,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    };
    if (encoded && method !== 'GET') {
      options.headers['Content-Length'] = Buffer.byteLength(encoded);
    }
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(body) }); }
        catch (e) { resolve({ status: res.statusCode, data: { raw: body } }); }
      });
    });
    req.on('error', reject);
    if (encoded && method !== 'GET') req.write(encoded);
    req.end();
  });
}

const ALLOWED_ORIGINS = [
  'https://seu-voto-one.vercel.app',
  'https://seuvoto.app'
];

function getAllowedOrigin(req) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin)) return origin;
  if (origin.endsWith('.vercel.app') && origin.includes('seu-voto')) return origin;
  return ALLOWED_ORIGINS[0];
}

module.exports = async function handler(req, res) {
  const allowedOrigin = getAllowedOrigin(req);
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return res.status(500).json({ error: 'STRIPE_SECRET_KEY não configurado' });

  const { amount, vote } = req.body;
  const validVotes = ['esquerda', 'centro', 'direita', 'nulo'];

  const numAmount = Number(amount);
  if (!amount || isNaN(numAmount) || numAmount < 1) {
    return res.status(400).json({ error: 'Valor mínimo de R$ 1,00' });
  }
  if (numAmount > 50000) {
    return res.status(400).json({ error: 'Valor máximo de R$ 50.000,00' });
  }
  if (!vote || !validVotes.includes(vote)) {
    return res.status(400).json({ error: 'Voto inválido' });
  }

  const amountCents = Math.round(numAmount * 100);
  const voteLabels = { esquerda: 'Esquerda', centro: 'Centro', direita: 'Direita', nulo: 'Nulo' };
  const description = 'Voto: ' + voteLabels[vote] + ' — R$ ' + numAmount.toFixed(2);

  try {
    const piResp = await stripeRequest('POST', '/payment_intents', {
      amount: amountCents,
      currency: 'brl',
      automatic_payment_methods: { enabled: 'true', allow_redirects: 'never' },
      payment_method_data: { type: 'pix' },
      confirm: 'true',
      description,
      metadata: { vote, amount: String(numAmount) }
    }, secretKey);

    const pi = piResp.data;

    if (pi.error) {
      return res.status(400).json({ error: pi.error.message || 'Erro ao criar pagamento Pix' });
    }

    const pixAction = pi.next_action && pi.next_action.pix_display_qr_code;
    if (pixAction) {
      return res.status(200).json({
        type: 'pix',
        payment_intent_id: pi.id,
        qr_data: pixAction.data,
        qr_image: pixAction.image_url_png,
        expires_at: pixAction.expires_at
      });
    }

    return res.status(400).json({ error: 'Erro ao gerar QR Code Pix' });
  } catch (e) {
    return res.status(500).json({ error: 'Erro de conexão. Tente novamente.' });
  }
};
