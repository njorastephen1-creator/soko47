export default async function handler(req, res) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set" });

  const model = "gemini-3.8-flash";
  const body = { contents: [{ parts: [{ text: "What is 2+2? Reply with just the number." }] }] };
  
  // Try both v1beta and v1 endpoints just in case
  const urls = [
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${key}`
  ];

  let lastError = null;

  // Try up to 4 times total (2 URLs x 2 retries) to beat the 503 traffic jam
  for (const url of urls) {
    for (let i = 0; i < 2; i++) {
      try {
        const r = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        const data = await r.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        
        if (reply) {
          return res.status(200).json({ ok: true, model, reply, endpoint: url.includes("v1beta") ? "v1beta" : "v1" });
        }
        lastError = data?.error?.message || "no text";
      } catch (e) {
        lastError = e.message;
      }
      // Wait 2 seconds before retrying to let Google's servers cool down
      if (i < 1) await new Promise(r => setTimeout(r, 2000)); 
    }
  }

  res.status(200).json({ ok: false, model, last_error: lastError });
}