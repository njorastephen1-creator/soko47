export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  // Try each model in order; use the first one that actually replies.
  const MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.8-flash"];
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