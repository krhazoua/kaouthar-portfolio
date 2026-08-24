import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { publicProcedure } from "./_core/trpc";

const CONTACT_RECIPIENT = "rhazouanekaouthar@gmail.com";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;

const contactInput = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address").max(320),
  message: z.string().trim().min(10, "Message is too short").max(5000),
  website: z.string().max(200).optional(),
});

type RateBucket = { count: number; resetAt: number };
const rateBuckets = new Map<string, RateBucket>();

function getClientKey(req: { ip?: string }) {
  return req.ip?.trim() || "unknown";
}

function enforceRateLimit(key: string) {
  const now = Date.now();
  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return;
  }
  if (current.count >= RATE_LIMIT) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many contact attempts. Please try again later." });
  }
  current.count += 1;
}

export const contactRouter = {
  send: publicProcedure.input(contactInput).mutation(async ({ input, ctx }) => {
    if (input.website) return { success: true } as const;

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Email service is not configured." });
    }

    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
    if (!fromEmail) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: "Email sending is unavailable until a verified Resend sender is configured.",
      });
    }
    if (/[\r\n]/.test(fromEmail)) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: "The configured Resend sender is invalid.",
      });
    }

    enforceRateLimit(getClientKey(ctx.req));

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    try {
      const response = await fetch(RESEND_ENDPOINT, {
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

      if (!response.ok) {
        const providerError = await response.text().catch(() => "");
        console.error("[Resend] Email delivery failed", response.status, providerError.slice(0, 500));
        throw new TRPCError({ code: "BAD_GATEWAY", message: "Email delivery failed. Please try again later." });
      }

      return { success: true } as const;
    } catch (error) {
      if (error instanceof TRPCError) throw error;
      console.error("[Resend] Email request failed", error);
      throw new TRPCError({ code: "BAD_GATEWAY", message: "Email delivery failed. Please try again later." });
    } finally {
      clearTimeout(timeout);
    }
  }),
};
