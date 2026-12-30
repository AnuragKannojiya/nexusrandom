import * as zod from "zod";

export * from "./generated/api";

export const CreateContactBody = zod.object({
  topic: zod.string().trim().min(2, "Topic is required").max(100),
  email: zod
    .string()
    .trim()
    .max(255)
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Please enter a valid email address",
    }),
  message: zod
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(4000, "Message must be under 4000 characters"),
});

export const UpdateContactStatusBody = zod.object({
  status: zod.enum(["new", "reviewed", "resolved"]),
  adminNote: zod.string().trim().max(2000).optional().nullable(),
});
