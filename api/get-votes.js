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
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 's-maxage=10, stale-while-revalidate=30');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return res.status(500).json({ error: 'STRIPE_SECRET_KEY não configurado' });

  const totals = {
    esquerda: { votes: 0, amount: 0 },
    centro:   { votes: 0, amount: 0 },
    direita:  { votes: 0, amount: 0 },
    nulo:     { votes: 0, amount: 0 }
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
            totals[vote].votes++;
            totals[vote].amount += parseFloat(amount);
          }
        }
        startingAfter = result.data[result.data.length - 1].id;
      }

      hasMore = result.has_more === true;
    }

    return res.status(200).json(totals);
  } catch (e) {
    return res.status(500).json({ error: 'Erro: ' + e.message });
  }
};
