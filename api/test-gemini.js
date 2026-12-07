export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set in Vercel" });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`;
  const body = {
    contents: [{ parts: [{ text: "Say a one-line greeting to Soko47, a Kenyan marketplace." }] }]
  };

  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await r.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "no reply";
  res.status(200).json({ ok: true, reply });
}