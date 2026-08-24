import { afterEach, describe, expect, it, vi } from "vitest";
import { contactHandler } from "./contact";

const originalApiKey = process.env.RESEND_API_KEY;
const originalFromEmail = process.env.RESEND_FROM_EMAIL;

function event(body: unknown, ip = "203.0.113.40") {
  return {
    httpMethod: "POST",
    headers: { "x-nf-client-connection-ip": ip },
    body: JSON.stringify(body),
    isBase64Encoded: false,
  } as never;
}

afterEach(() => {
  vi.restoreAllMocks();
  if (originalApiKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalApiKey;
  if (originalFromEmail === undefined) delete process.env.RESEND_FROM_EMAIL;
  else process.env.RESEND_FROM_EMAIL = originalFromEmail;
});

describe("Netlify contact function", () => {
  it("rejects invalid input before contacting Resend", async () => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.RESEND_FROM_EMAIL = "Kaouthar <contact@example.com>";
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const result = await contactHandler(event({ name: "", email: "bad", message: "short" }));

    expect(result.statusCode).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("short-circuits a filled honeypot without contacting Resend", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const result = await contactHandler(event({ name: "Bot", email: "bot@example.com", message: "Automated message", website: "https://spam.example" }, "203.0.113.41"));

    expect(result.statusCode).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("blocks delivery when no verified sender is configured", async () => {
    process.env.RESEND_API_KEY = "test-key";
    delete process.env.RESEND_FROM_EMAIL;
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const result = await contactHandler(event({ name: "Kaouthar", email: "visitor@example.com", message: "A valid portfolio enquiry." }, "203.0.113.42"));

    expect(result.statusCode).toBe(412);
    expect(JSON.parse(result.body as string).message).toContain("verified Resend sender");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends the validated payload to Resend with the fixed recipient", async () => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.RESEND_FROM_EMAIL = "Kaouthar <contact@example.com>";
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));

    const result = await contactHandler(event({ name: "Kaouthar", email: "visitor@example.com", message: "I would like to discuss an engineering project." }, "203.0.113.43"));

    expect(result.statusCode).toBe(200);
    expect(fetchSpy).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
      method: "POST",
      headers: expect.objectContaining({ Authorization: "Bearer test-key" }),
    }));
    const request = fetchSpy.mock.calls[0]?.[1];
    const payload = JSON.parse(String(request?.body));
    expect(payload.to).toEqual(["rhazouanekaouthar@gmail.com"]);
    expect(payload.reply_to).toBe("visitor@example.com");
  });
});
