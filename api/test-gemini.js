export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  // READ FIRST: get the real model list, no filtering
  const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}&pageSize=100`);
  const list = await listRes.json();
  const all = list.models || [];
  const names = all.map(m => String(m.name).replace("models/", ""));

  const body = { contents: [{ parts: [{ text: "What is 2+2? Reply with just the number." }] }] };
  const tried = [];

  for (const m of names.slice(0, 10)) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return res.status(200).json({ ok: true, model: m, reply });
      tried.push(`${m}: ${data?.error?.status || "no text"}`);
    } catch (e) {
      tried.push(`${m}: fetch error`);
    }
    await new Promise(r => setTimeout(r, 1000));
  }

  res.status(200).json({
    ok: false,
    model_count: names.length,
    available_models: names.slice(0, 12),
    first_model_raw: all[0],
    tried
  });
}