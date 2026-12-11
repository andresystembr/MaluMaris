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

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return res.status(500).json({ error: 'STRIPE_SECRET_KEY não configurado' });

  const { payment_intent_id } = req.body;
  if (!payment_intent_id) return res.status(400).json({ error: 'payment_intent_id obrigatório' });

  try {
    const pi = await stripeGet('/payment_intents/' + encodeURIComponent(payment_intent_id), secretKey);

    if (pi.error) {
      return res.status(400).json({ error: pi.error.message });
    }

    return res.status(200).json({
      status: pi.status,
      vote: pi.metadata?.vote || null,
      amount: pi.metadata?.amount || null
    });
  } catch (e) {
    return res.status(500).json({ error: 'Erro: ' + e.message });
  }
};
