import { createHash } from "node:crypto";

const attempts = new Map();
const recipient = "bumbudeofficial@gmail.com";
const field = value => typeof value === "string" ? value.trim() : "";

export default async function contact(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== "POST") return fail(405);
  if (req.headers.origin && !["https://kaenofficial.com", "https://www.kaenofficial.com"].includes(req.headers.origin)) return fail(403);
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") return fail(415);
  if (Number(req.headers["content-length"]) > 32768) return fail(413);
  let data;
  try { data = req.body || {}; } catch { return fail(400); }
  const name = field(data.name), email = field(data.email), message = field(data.message);
  if (data._honey || !name || name.length > 100 || /[\r\n]/.test(name) ||
      !message || message.length > 5000 || email.length > 254 ||
      !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email)) return fail(400);
  const key = process.env.RESEND_API_KEY;
  if (!key) return fail(503);

  // Best-effort per-instance throttle. Never store message content.
  const ip = req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || req.socket?.remoteAddress;
  const now = Date.now();
  for (const [id, entry] of attempts) if (entry.until <= now) attempts.delete(id);
  const entry = attempts.get(ip) || { count: 0, until: now + 60000 };
  if (++entry.count > 4 || attempts.size >= 5000) return fail(429);
  attempts.set(ip, entry);
  const payload = JSON.stringify({
    from: process.env.RESEND_FROM || "Kaen Portfolio <onboarding@resend.dev>",
    to: [recipient], reply_to: email,
    subject: "New project enquiry from kaenofficial.com",
    text: "From: " + name + " <" + email + ">\n\n" + message
  });
  const id = createHash("sha256").update(payload + Math.floor(now / 300000)).digest("hex");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(8000),
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json", "Idempotency-Key": id },
      body: payload
    });
    if (!response.ok || !(await response.json()).id) {
      console.error("Contact request rejected by Resend", response.status);
      return fail(502);
    }
    return res.status(200).json({ ok: true });
  } catch { return fail(502); }
}
