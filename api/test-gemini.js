export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  // READ FIRST: ask Google exactly which models this key can use
  const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}&pageSize=50`);
  const list = await listRes.json();
  const models = (list.models || [])
    .filter(m => (m.supportedMethods || []).includes("generateContent"))
    .map(m => m.name.replace("models/", ""))
    .slice(0, 5);

  const body = { contents: [{ parts: [{ text: "What is 2+2? Reply with just the number." }] }] };
  const attempts = [];

  for (const m of models) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return res.status(200).json({ ok: true, model: m, reply });
      attempts.push(`${m}: ${data?.error?.status || "no text"}`);
    } catch (e) {
      attempts.push(`${m}: fetch error`);
    }
    await new Promise(r => setTimeout(r, 1200)); // brief pause, let traffic clear
  }
  res.status(200).json({ ok: false, available_models: models, tried: attempts });
}