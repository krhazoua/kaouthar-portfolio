import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const originalFetch = globalThis.fetch;
const originalFromEmail = process.env.RESEND_FROM_EMAIL;

function createContext(ip = "203.0.113.10"): TrpcContext {
  return {
    user: null,
    req: { ip, headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalFromEmail === undefined) delete process.env.RESEND_FROM_EMAIL;
  else process.env.RESEND_FROM_EMAIL = originalFromEmail;
  vi.restoreAllMocks();
});

describe("contact.send", () => {
  it("sends the validated payload to the configured recipient through Resend", async () => {
    process.env.RESEND_FROM_EMAIL = "Test Sender <sender@example.com>";
    const fetchMock = vi.fn<typeof fetch>(async () => new Response(JSON.stringify({ id: "email_test" }), { status: 200 }));
    globalThis.fetch = fetchMock;

    const result = await appRouter.createCaller(createContext()).contact.send({
      name: "Alex Applicant",
      email: "alex@example.com",
      message: "I would like to discuss an engineering opportunity.",
    });

    expect(result).toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({ "Content-Type": "application/json" });
    const payload = JSON.parse(String(init?.body));
    expect(payload.to).toEqual(["rhazouanekaouthar@gmail.com"]);
    expect(payload.reply_to).toBe("alex@example.com");
    expect(payload.text).toContain("I would like to discuss an engineering opportunity.");
    expect(String((init?.headers as Record<string, string>).Authorization)).toMatch(/^Bearer .+/);
  });

  it("blocks delivery when no verified sender is configured", async () => {
    delete process.env.RESEND_FROM_EMAIL;
    const fetchMock = vi.fn<typeof fetch>();
    globalThis.fetch = fetchMock;

    await expect(appRouter.createCaller(createContext("203.0.113.13")).contact.send({
      name: "Kaouthar",
      email: "visitor@example.com",
      message: "This message must not be sent before deployment.",
    })).rejects.toMatchObject({
      code: "PRECONDITION_FAILED",
      message: expect.stringContaining("verified Resend sender"),
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("ignores a filled honeypot without contacting Resend", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    globalThis.fetch = fetchMock;

    const result = await appRouter.createCaller(createContext("203.0.113.12")).contact.send({
      name: "Bot",
      email: "bot@example.com",
      message: "This is a bot message.",
      website: "filled-by-bot",
    });

    expect(result).toEqual({ success: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects invalid input before contacting Resend", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    globalThis.fetch = fetchMock;

    await expect(appRouter.createCaller(createContext("203.0.113.11")).contact.send({
      name: "A",
      email: "not-an-email",
      message: "short",
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(fetchMock).not.toHaveBeenCalled();
  });
});
