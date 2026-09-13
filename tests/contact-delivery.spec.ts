import { test, expect } from "@playwright/test";
import { deliverContact } from "../lib/contact-delivery";
const data = {
  name: "QA Visitor",
  company: "",
  email: "qa@example.com",
  projectType: "Business Website",
  budget: "Not sure yet",
  timeline: "Flexible / exploring",
  description: "Synthetic contact validation. No email is sent in this test.",
  website: "",
};
function request() {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      "X-Forwarded-For": crypto.randomUUID(),
    },
    body: JSON.stringify(data),
  });
}
test("direct delivery confirms success only after a provider acceptance", async () => {
  const originalFetch = global.fetch,
    originalKey = process.env.RESEND_API_KEY,
    originalFrom = process.env.CONTACT_FROM_EMAIL;
  process.env.RESEND_API_KEY = "test-only-key";
  process.env.CONTACT_FROM_EMAIL = "test@example.com";
  try {
    let calls = 0;
    global.fetch = async (url, options) => {
      calls++;
      expect(url).toBe("https://api.resend.com/emails");
      const payload = JSON.parse(String(options?.body));
      expect(payload.to).toEqual(["ajaysettu1@gmail.com"]);
      expect(payload.reply_to).toBe(data.email);
      expect(payload.text).toContain(data.description);
      return Response.json({ id: "synthetic-provider-id" });
    };
    const response = await deliverContact(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: true });
    expect(calls).toBe(1);
    global.fetch = async () =>
      Response.json({ error: "provider failure" }, { status: 500 });
    const failed = await deliverContact(request());
    expect(failed.status).toBe(502);
    expect(await failed.json()).not.toHaveProperty("received");
    global.fetch = async () => Response.json({});
    expect((await deliverContact(request())).status).toBe(502);
    global.fetch = async () => {
      throw new Error("synthetic timeout");
    };
    expect((await deliverContact(request())).status).toBe(502);
  } finally {
    global.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = originalKey;
    if (originalFrom === undefined) delete process.env.CONTACT_FROM_EMAIL;
    else process.env.CONTACT_FROM_EMAIL = originalFrom;
  }
});
