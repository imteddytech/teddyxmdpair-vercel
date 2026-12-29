const API_BASE = process.env.PAIR_API_URL || 'https://pair-teddyxmd-504253b8bbeb.herokuapp.com/code';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const raw = req.method === 'GET' ? req.query.number : req.body?.number;
  const number = String(raw || '').replace(/\D/g, '');

  if (number.length < 6 || number.length > 20) {
    return res.status(400).json({ error: 'Enter a valid phone number with country code (6–20 digits).' });
  }

  try {
    const endpoint = new URL(API_BASE);
    endpoint.searchParams.set('number', number);

    const upstream = await fetch(endpoint.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(25000)
    });

    const data = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: data?.error || 'Pairing service is temporarily unavailable.' });
    }

    const code = data?.code;
    if (!code || code === 'Service Unavailable') {
      return res.status(503).json({ error: 'Pairing service is temporarily unavailable. Please try again shortly.' });
    }

    return res.status(200).json({ code: String(code), number });
  } catch (error) {
    console.error('Pairing API proxy error:', error);
    return res.status(502).json({ error: 'Could not reach the pairing service. Please try again later.' });
  }
};