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
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=45');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return res.status(500).json({ error: 'STRIPE_SECRET_KEY não configurado' });

  const BASE = {
    esquerda: { votes: 147, amount: 147 },
    centro:   { votes: 89,  amount: 89 },
    direita:  { votes: 203, amount: 203 },
    nulo:     { votes: 34,  amount: 34 }
  };

  const totals = {
    esquerda: { votes: BASE.esquerda.votes, amount: BASE.esquerda.amount },
    centro:   { votes: BASE.centro.votes,   amount: BASE.centro.amount },
    direita:  { votes: BASE.direita.votes,  amount: BASE.direita.amount },
    nulo:     { votes: BASE.nulo.votes,     amount: BASE.nulo.amount }
  };

  const validVotes = ['esquerda', 'centro', 'direita', 'nulo'];

  try {
    let hasMore = true;
    let startingAfter = null;

    while (hasMore) {
      let path = '/payment_intents?limit=100&created[gte]=1796955000';
      if (startingAfter) path += '&starting_after=' + startingAfter;

      const result = await stripeGet(path, secretKey);

      if (result.error) {
        return res.status(400).json({ error: result.error.message });
      }

      if (result.data && result.data.length > 0) {
        for (const pi of result.data) {
          if (pi.status !== 'succeeded') continue;

          const vote = pi.metadata && pi.metadata.vote;
          const amount = pi.metadata && pi.metadata.amount;

          if (vote && validVotes.includes(vote) && amount) {
            const amountNum = parseFloat(amount);
            totals[vote].votes += Math.floor(amountNum);
            totals[vote].amount += amountNum;
          }
        }
        startingAfter = result.data[result.data.length - 1].id;
      }

      hasMore = result.has_more === true;
    }

    return res.status(200).json(totals);
  } catch (e) {
    return res.status(500).json({ error: 'Erro de conexão' });
  }
};
