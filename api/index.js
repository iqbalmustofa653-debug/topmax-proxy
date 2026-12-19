// Proxy Topmax -> Apps Script (Vercel Serverless Function)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxwvIMUmr_QAIyYLAG1-7tSXJjFAQBXnIIV1MOfOR7J70-rqSQgqhI3_PSvRG_PcG1pkA/exec';
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  if (!body || typeof body !== 'object') body = {};
  const allowed = new Set(['names','register','affInfo','affSubmit','login','load','addSale','delSale','addPr','setPr','delPr','addAff','delAff','togAff','addLive','delLive','saveLog','addMk','updMk','updateMk','changePin','delMk','approveProposal','rejectProposal','cars','addCar','updCar','delCar','uploadCarPhoto','setSaleStatus','addPO','setPOStatus','delPO','addBuku','accBuku','verifBuku','updBuku','delBuku','uploadBukti']);
  if (!allowed.has(body.action)) return res.status(400).json({ error: 'Action tidak dikenal' });
  try {
    const upstream = await fetch(APPS_SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
    const text = await upstream.text();
    let data; try { data = JSON.parse(text); } catch (e) { data = { error: 'Balasan server tidak valid' }; }
    return res.status(upstream.ok ? 200 : 502).json(data);
  } catch (e) { return res.status(502).json({ error: 'Tidak bisa terhubung ke server dashboard' }); }
};
