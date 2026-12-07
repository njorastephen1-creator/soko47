const KEY = "pFMJ3m2#HKa!t9F";
const PHONE = "+254712345678"; // <-- CHANGE THIS TO YOUR REAL NUMBER (e.g. +254712345678)

const res = await fetch("https://api.sandbox.africastalking.com/version1/messaging", {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
    "Accept": "application/json",
    "apiKey": KEY
  },
  body: "username=sandbox&to=" + encodeURIComponent(PHONE) + "&message=" + encodeURIComponent("Soko47 test: SMS alerts are working! Ready for soft launch.")
});
console.log("status:", res.status);
console.log(await res.text());