import { z } from "zod";

export const CLASS_OPTIONS = [
  "Nursery", "LKG", "UKG",
  "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
  "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10",
  "Hifz-e-Qur'an Program",
] as const;

export const YEAR_OPTIONS = ["2027–2028", "2028–2029"] as const;

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(\+91)?[6-9]\d{9}$/.test(v), { message: "Enter a valid 10-digit Indian mobile number" });

export const admissionSchema = z.object({
  kind: z.literal("admission"),
  parentName: z.string().trim().min(2, "Please enter the parent's name").max(100),
  childName: z.string().trim().min(2, "Please enter the child's name").max(100),
  phone,
  email: z.string().trim().max(255).email("Enter a valid email address").or(z.literal("")),
  classApplying: z.enum(CLASS_OPTIONS, { errorMap: () => ({ message: "Select a class" }) }),
  academicYear: z.enum(YEAR_OPTIONS, { errorMap: () => ({ message: "Select an academic year" }) }),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
});

export const contactSchema = z.object({
  kind: z.literal("contact"),
  parentName: z.string().trim().min(2, "Please enter your name").max(100),
  phone,
  email: z.string().trim().max(255).email("Enter a valid email address").or(z.literal("")),
  message: z.string().trim().min(5, "Please write a short message").max(1000, "Message must be under 1000 characters"),
});

export const enquirySchema = z.discriminatedUnion("kind", [admissionSchema, contactSchema]);
export type EnquiryInput = z.input<typeof enquirySchema>;
