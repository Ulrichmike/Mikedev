import { describe, expect, it } from "vitest";

import { POST } from "../src/app/api/booking/route";

function request(body: Record<string, unknown>, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/booking", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

describe("booking route", () => {
  it("rejects invalid JSON", async () => {
    const req = new Request("http://localhost/api/booking", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });

    const response = await POST(req);
    expect(response.status).toBe(400);
  });

  it("rejects missing or invalid contact data", async () => {
    const response = await POST(request({ name: "", email: "invalid", message: "" }));
    expect(response.status).toBe(400);
  });

  it("returns success silently for honeypot submissions", async () => {
    const response = await POST(request({
      name: "Robot",
      email: "robot@example.com",
      message: "spam",
      website: "https://spam.example",
    }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
  });

  it("accepts valid project types and reports missing email configuration", async () => {
    delete process.env.RESEND_API_KEY;
    const response = await POST(request({
      name: "Test Client",
      email: "client@example.com",
      projectType: "SaaS",
      contactPreference: "Email",
      message: "Je souhaite construire un produit.",
    }));

    expect([503, 500]).toContain(response.status);
  });

  it("rejects unsupported content types", async () => {
    const req = new Request("http://localhost/api/booking", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "test",
    });

    const response = await POST(req);
    expect(response.status).toBe(415);
  });
});
