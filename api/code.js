// Calls the pairing service from the server (like the bot does), so CORS never applies.
const API = 'https://pair-teddyxmd-504253b8bbeb.herokuapp.com/code';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const number = String(req.query.number || '').replace(/[^0-9]/g, '');
  if (number.length < 6 || number.length > 20) {
    return res.status(400).json({ error: 'Please use digits only (6–20 digits).' });
  }
  try {
    const r = await fetch(`${API}?number=${number}`, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const { code } = await r.json();
    if (!code || code === 'Service Unavailable') {
      return res.status(503).json({ error: 'Service is currently unavailable. Please try again later.' });
    }
    return res.status(200).json({ code });
  } catch (e) {
    console.error('Pair API Error:', e.message);
    return res.status(502).json({ error: 'Failed to generate pairing code. Please try again later.' });
  }
};
