import { createHash } from "node:crypto";
import { contactSchema, formatBrief } from "./contact-schema";
import { site } from "@/data/site";
import { getSiteUrl } from "./seo";

const requests = new Map<string, { count: number; reset: number }>();
function allowed(request: Request) {
  const now = Date.now();
  for (const [key, value] of requests)
    if (value.reset <= now) requests.delete(key);
  // Best-effort process-local protection. A shared rate limiter belongs at the hosting edge.
  const key = createHash("sha256")
    .update(
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local",
    )
    .digest("hex");
  const previous = requests.get(key);
  if ((previous && previous.count >= 5) || (!previous && requests.size >= 1000))
    return false;
  requests.set(key, {
    count: (previous?.count || 0) + 1,
    reset: previous?.reset || now + 600_000,
  });
  return true;
}
const reply = (message: string, status: number) =>
  Response.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
async function boundedBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty");
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 32_768) {
      await reader.cancel();
      throw new Error("large");
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export async function deliverContact(request: Request) {
  const origin = request.headers.get("origin");
  const trusted = getSiteUrl()?.origin || new URL(request.url).origin;
  if (origin && origin !== trusted)
    return reply("This request origin is not allowed.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply("Expected a JSON request.", 415);
  let input: unknown;
  try {
    input = await boundedBody(request);
  } catch (error) {
    return reply(
      error instanceof Error && error.message === "large"
        ? "The request is too large."
        : "The request could not be read.",
      error instanceof Error && error.message === "large" ? 413 : 400,
    );
  }
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success)
    return reply("Check the form fields and try again.", 400);
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from)
    return reply(
      "Direct submission is unavailable. Your brief has not been sent. Please use the email option.",
      503,
    );
  if (!allowed(request))
    return reply(
      "Too many attempts. Please wait a few minutes or contact Ajay by email.",
      429,
    );
  const data = parsed.data;
  const submissionId = request.headers.get("idempotency-key");
  if (!submissionId || !/^[a-zA-Z0-9-]{16,64}$/.test(submissionId))
    return reply(
      "The submission identifier is invalid. Please retry from the form.",
      400,
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-${submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: data.email,
        subject: `Project enquiry: ${data.projectType}`,
        text: formatBrief(data),
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok)
      return reply(
        "Delivery could not be confirmed. Your brief is still here; retry or use email.",
        502,
      );
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id)
      return reply("Delivery could not be confirmed. Please use email.", 502);
    return Response.json(
      { received: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply(
      "Delivery could not be confirmed. Your brief is still here; retry or use email.",
      502,
    );
  }
}
