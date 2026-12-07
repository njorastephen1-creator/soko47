const KEY = "atsk_53884435bae0e7af235b5dbb296cf90d5f77099b1e9cbf93d072447b4ade3fb6d3dd07eb";
const PHONE = "+254712345678"; // <-- CHANGE to your real number

for (const u of ["sandbox", "soko47"]) {
  const res = await fetch("https://api.sandbox.africastalking.com/version1/messaging", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json", apiKey: KEY },
    body: "username=" + u + "&to=" + encodeURIComponent(PHONE) + "&message=" + encodeURIComponent("Soko47 test: SMS alerts work!")
  });
  console.log(u, "->", res.status, (await res.text()).slice(0, 140));
}