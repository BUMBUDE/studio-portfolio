import test from "node:test";
import assert from "node:assert/strict";
import contact from "../api/contact.js";

test("contact form only reports success when Resend accepts the message", async t => {
  const body = { name: "Test", email: "test@example.com", message: "Project details" };
  const headers = { "content-type": "application/json", origin: "https://kaenofficial.com" };
  const send = async (fields = {}, options = {}) => {
    const res = { setHeader() {}, status(code) { this.code = code; return this; }, json(data) { return [this.code, data.ok]; } };
    return contact({ method: "POST", headers, body: {...body, ...fields}, ...options }, res);
  };
  const old = process.env.RESEND_API_KEY;
  t.after(() => { if (old) process.env.RESEND_API_KEY = old; else delete process.env.RESEND_API_KEY; });
  delete process.env.RESEND_API_KEY;
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push([url, options]);
    if (calls.length === 3) return new Response("denied", {status:403});
    if (calls.length === 4) throw new Error("offline");
    return Response.json({id:"example"});
  });
  assert.deepEqual(await send(), [503,false]);
  process.env.RESEND_API_KEY = "fake";
  assert.deepEqual(await send({}, {method:"GET"}), [405,false]);
  assert.deepEqual(await send({}, {headers:{...headers, origin:"https://example.com"}}), [403,false]);
  for (const bad of [{name:" "},{email:"bad"},{message:" "},{_honey:"bot"},{message:"a".repeat(5001)}])
    assert.deepEqual(await send(bad), [400,false]);
  assert.equal(calls.length,0);
  assert.deepEqual(await send({to:"other@example.com"}), [200,true]);
  assert.deepEqual(await send(), [200,true]);
  const payload = JSON.parse(calls[0][1].body);
  assert.deepEqual(payload.to, ["bumbudeofficial@gmail.com"]);
  assert.equal(payload.reply_to, body.email);
  assert.equal(calls[0][1].headers["Idempotency-Key"], calls[1][1].headers["Idempotency-Key"]);
  assert.deepEqual(await send(), [502,false]);
  assert.deepEqual(await send(), [502,false]);
  assert.deepEqual(await send(), [429,false]);
});
