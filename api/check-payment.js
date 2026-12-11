const https = require('https');

function stripeGet(path, secretKey) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.stripe.com',
      path: '/v1' + path,
      method: 'GET',
      headers: { 'Authorization': 'Bearer ' + secretKey }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); }
        catch (e) { resolve({ raw: body }); }
      });
    });
    req.on('error', reject);
    req.end();
  });
}

const ALLOWED_ORIGINS = [
  'https://seu-voto-one.vercel.app',
  'https://seuvoto.app',
  'https://seuvoto.digital',
  'https://www.seuvoto.digital'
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

  const { payment_intent_id } = req.body;
  if (!payment_intent_id) return res.status(400).json({ error: 'payment_intent_id obrigatório' });

  if (!/^pi_[a-zA-Z0-9]+$/.test(payment_intent_id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const pi = await stripeGet('/payment_intents/' + encodeURIComponent(payment_intent_id), secretKey);

    if (pi.error) {
      return res.status(400).json({ error: 'Pagamento não encontrado' });
    }

    return res.status(200).json({
      status: pi.status
    });
  } catch (e) {
    return res.status(500).json({ error: 'Erro de conexão' });
  }
};
