import { describe, expect, it } from "vitest";

describe("Resend configuration", () => {
  it("accepts the current server API key without sending a message", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey, "RESEND_API_KEY must be configured for direct email delivery").toBeTruthy();

    const response = await fetch("https://api.resend.com/domains", {
      // Lightweight credential check only; this test never calls /emails.
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.ok, `Resend API rejected the configured key with ${response.status}`).toBe(true);
  }, 15_000);
});
