export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  // Try the most stable, battle-tested models first
  const MODELS = ["gemini-1.5-pro", "gemini-pro", "gemini-1.5-flash"];
  const body = { contents: [{ parts: [{ text: "What is 2+2? Reply with just the number." }] }] };

  const attempts = [];
  for (const m of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) {
        return res.status(200).json({ ok: true, model: m, reply });
      }
      attempts.push(`${m}: ${data?.error?.status || data?.error?.message || "no text"}`);
    } catch (e) {
      attempts.push(`${m}: fetch error ${e.message}`);
    }
  }
  res.status(200).json({ ok: false, tried: attempts });
}