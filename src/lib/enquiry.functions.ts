import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "@/lib/enquiry-schema";
import type { Database } from "@/integrations/supabase/types";

const mockEnquiries: Array<
  Database["public"]["Tables"]["enquiries"]["Insert"] & { created_at: string }
> = [];

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const row: Database["public"]["Tables"]["enquiries"]["Insert"] =
      data.kind === "admission"
        ? {
            kind: "admission",
            parent_name: data.parentName,
            child_name: data.childName,
            phone: data.phone,
            email: data.email || null,
            class_applying: data.classApplying,
            academic_year: data.academicYear,
            message: data.message || null,
          }
        : {
            kind: "contact",
            parent_name: data.parentName,
            phone: data.phone,
            email: data.email || null,
            message: data.message,
          };

    if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      console.warn("[AI Studio] Supabase not configured — storing enquiry in memory");
      mockEnquiries.push({ ...row, created_at: new Date().toISOString() });
      return { ok: true as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert(row);
    if (error) {
      console.error("enquiry insert failed", error.message);
      throw new Error("We couldn't save your enquiry. Please try again or call us.");
    }
    return { ok: true as const };
  });
