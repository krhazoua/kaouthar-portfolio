import type { Handler, HandlerEvent, HandlerResponse } from "@netlify/functions";
import { z } from "zod";

const CONTACT_RECIPIENT = "rhazouanekaouthar@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;
const MAX_BODY_BYTES = 16_000;

type RateBucket = { count: number; resetAt: number };
const rateBuckets = new Map<string, RateBucket>();

const contactInput = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address").max(320),
  message: z.string().trim().min(10, "Message is too short").max(5000),
  website: z.string().max(200).optional(),
});

function response(statusCode: number, payload: Record<string, unknown>): HandlerResponse {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(payload),
  };
}

function header(event: HandlerEvent, name: string) {
  return event.headers[name] ?? event.headers[name.toLowerCase()] ?? "";
}

function getClientKey(event: HandlerEvent) {
  return header(event, "x-nf-client-connection-ip") || header(event, "x-forwarded-for").split(",")[0]?.trim() || "unknown";
}

function enforceRateLimit(key: string) {
  const now = Date.now();
  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return;
  }
  if (current.count >= RATE_LIMIT) throw new Error("RATE_LIMIT");
  current.count += 1;
}

function parseBody(event: HandlerEvent) {
  if (!event.body) return null;
  const rawBody = event.isBase64Encoded ? Buffer.from(event.body, "base64").toString("utf8") : event.body;
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(rawBody) as unknown;
  } catch {
    return null;
  }
}

export const contactHandler: Handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return response(204, {});
  if (event.httpMethod !== "POST") return response(405, { message: "Method not allowed." });

  const parsed = contactInput.safeParse(parseBody(event));
  if (!parsed.success) return response(400, { message: "Please check the form fields and try again." });
  const input = parsed.data;

  // Do not reveal whether the request was accepted when the hidden honeypot is filled.
  if (input.website) return response(200, { success: true });

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return response(500, { message: "Email service is not configured." });

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  if (!fromEmail) return response(412, { message: "Email sending is unavailable until a verified Resend sender is configured." });
  if (!fromEmail || fromEmail.length > 320 || /[\r\n]/.test(fromEmail)) return response(412, { message: "The configured Resend sender is invalid." });

  try {
    enforceRateLimit(getClientKey(event));
  } catch (error) {
    if (error instanceof Error && error.message === "RATE_LIMIT") return response(429, { message: "Too many contact attempts. Please try again later." });
    return response(500, { message: "Email delivery failed. Please try again later." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [CONTACT_RECIPIENT],
        reply_to: input.email,
        subject: `Portfolio enquiry from ${input.name}`,
        text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
      }),
      signal: controller.signal,
    });

    if (!resendResponse.ok) {
      const providerError = await resendResponse.text().catch(() => "");
      console.error("[Netlify/Resend] Email delivery failed", resendResponse.status, providerError.slice(0, 500));
      return response(502, { message: "Email delivery failed. Please try again later." });
    }
    return response(200, { success: true });
  } catch (error) {
    console.error("[Netlify/Resend] Email request failed", error);
    return response(502, { message: "Email delivery failed. Please try again later." });
  } finally {
    clearTimeout(timeout);
  }
};

export const handler = contactHandler;
