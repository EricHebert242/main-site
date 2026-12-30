import { z } from "zod";

import { copy } from "@/content/site";

type ErrorMessages = (typeof copy)["en"]["form"]["errors"];

/** Builds the contact form rules with the error messages for one language. */
export function createContactSchema(m: ErrorMessages) {
  return z.object({
    name: z.string().trim().min(2, m.nameMin).max(100, m.nameMax),
    email: z.email(m.emailInvalid),
    message: z.string().trim().min(10, m.messageMin).max(2000, m.messageMax),
  });
}

// English rules, used by default and in tests.
export const contactSchema = createContactSchema(copy.en.form.errors);

export type ContactValues = z.infer<typeof contactSchema>;
