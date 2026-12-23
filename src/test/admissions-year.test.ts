import { describe, expect, it } from "vitest";
import { admissionSchema, YEAR_OPTIONS } from "@/lib/enquiry-schema";

describe("admissions academic year", () => {
  it("opens applications for 2027–2028", () => {
    expect(YEAR_OPTIONS).toContain("2027–2028");
    expect(YEAR_OPTIONS).not.toContain("2026–2027");
    expect(
      admissionSchema.safeParse({
        kind: "admission",
        parentName: "Sam Parent",
        childName: "Alex Student",
        phone: "9063915055",
        email: "",
        classApplying: "Grade 1",
        academicYear: "2027–2028",
        message: "",
      }).success,
    ).toBe(true);
  });
});