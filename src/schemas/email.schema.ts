import * as z from "zod";

const UNSAFE_CHARS_REGEX = /[<>"'`\s]/;

export const emailSchema = z
  .email({
    error: (issue) =>
      !issue.input || String(issue.input).trim() === ""
        ? "Email is required"
        : "Enter a valid email"
  })
  .trim()
  .toLowerCase()
  .max(254, { error: "Email cannot exceed 254 characters" })
  .refine((val) => !UNSAFE_CHARS_REGEX.test(val), {
    error: "Email contains invalid characters"
  })
  .refine((val) => !val.toLowerCase().startsWith("javascript:"), {
    error: "Invalid email protocol"
  });

export type EmailInput = z.infer<typeof emailSchema>;