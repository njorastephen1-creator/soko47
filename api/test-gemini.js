export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  // Use the newest model Google just recommended
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${key}`;
  
  const body = {
    contents: [{ parts: [{ text: "What is 2+2? Reply with just the number." }] }]
  };

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    
    const data = await r.json();
    
    // Try to find the text in the standard location
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (reply) {
      res.status(200).json({ ok: true, reply });
    } else {
      // If no text, show us the raw response so we can see why
      res.status(200).json({ ok: false, raw_response: data });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}