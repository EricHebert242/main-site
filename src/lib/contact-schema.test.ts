import { describe, expect, it } from "vitest";

import { contactSchema } from "./contact-schema";

const valid = {
  name: "Jane Smith",
  email: "jane@company.com",
  message: "I'd like to talk about a project.",
};

describe("contactSchema", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("trims whitespace before checking lengths", () => {
    const result = contactSchema.safeParse({ ...valid, name: "   J   " });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("Enter a valid email address.");
  });

  it("rejects a message that is too short", () => {
    const result = contactSchema.safeParse({ ...valid, message: "Hi" });
    expect(result.error?.issues[0]?.message).toBe("Write at least 10 characters.");
  });
});
