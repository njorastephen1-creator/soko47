const KEY = "atsk_53884435bae0e7af235b5dbb296cf90d5f77099b1e9cbf93d072447b4ade3fb6d3dd07eb";
const PHONE = "+254712345678"; // <-- your real number

const combos = [
  ["sandbox-host", "apiKey-header", "sandbox"],
  ["sandbox-host", "Bearer-header", "sandbox"],
  ["sandbox-host", "apiKey-header", "paernj"],
  ["live-host", "apiKey-header", "sandbox"],
  ["live-host", "Bearer-header", "sandbox"],
  ["live-host", "apiKey-header", "soko47"],
];

for (const [host, style, user] of combos) {
  const url = (host === "sandbox-host" ? "https://api.sandbox.africastalking.com" : "https://api.africastalking.com") + "/version1/messaging";
  const headers = { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" };
  if (style === "apiKey-header") headers.apiKey = KEY;
  else headers.Authorization = "Bearer " + KEY;
  try {
    const res = await fetch(url, { method: "POST", headers, body: "username=" + user + "&to=" + encodeURIComponent(PHONE) + "&message=" + encodeURIComponent("Soko47 test") });
    console.log(host, "|", style, "|", user, "->", res.status, (await res.text()).slice(0, 90));
  } catch (e) { console.log(host, "|", style, "|", user, "-> ERROR", e.message); }
}