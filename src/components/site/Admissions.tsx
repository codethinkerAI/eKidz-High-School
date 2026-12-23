import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle, Phone } from "lucide-react";
import { admissionSchema, CLASS_OPTIONS, YEAR_OPTIONS } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { photos } from "@/lib/photos";
import { SCHOOL } from "@/lib/site";
import { Field, inputCls } from "./fields";
import { Reveal } from "./Reveal";

export function AdmissionsBanner() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-12 sm:px-14 sm:py-16 lg:py-20">
          <img src={photos.graduation1} alt="" loading="lazy" className="absolute inset-y-0 right-0 -z-20 hidden h-full w-1/2 object-cover lg:block" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy to-navy/30" />
          <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full border-[18px] border-gold/15" />
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-navy-deep sm:text-sm">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-navy-deep" /> Admissions Open for Academic Year 2027–2028
            </span>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-on-dark sm:text-5xl">Give Your Child the Foundation for a Brighter Future.</h2>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
              <Link to="/" hash="enquiry" className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy-deep transition hover:-translate-y-0.5 hover:shadow-lift">
                Enquire Now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={SCHOOL.phoneHref} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-on-dark/30 px-7 py-3.5 font-bold text-on-dark transition hover:border-on-dark hover:bg-on-dark/10">
                <Phone className="h-4 w-4" /> Contact Admissions
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type Errors = Partial<Record<string, string>>;
const empty = { parentName: "", childName: "", phone: "", email: "", classApplying: "", academicYear: "2027–2028", message: "" };

export function AdmissionForm() {
  const submit = useServerFn(submitEnquiry);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = admissionSchema.safeParse({ kind: "admission", ...values });
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      await submit({ data: parsed.data });
      setStatus("done");
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl bg-card p-10 text-center shadow-soft sm:p-14">
        <CheckCircle2 className="h-16 w-16 text-royal" />
        <h3 className="mt-6 text-2xl font-bold text-navy">Thank you — your enquiry has been received.</h3>
        <p className="mt-3 max-w-md text-muted-foreground">Our admissions team will contact you soon. For anything urgent, call us on <a href={SCHOOL.phoneHref} className="font-semibold text-royal">{SCHOOL.phone}</a>.</p>
        <button onClick={() => setStatus("idle")} className="mt-8 rounded-full border-2 border-navy px-6 py-3 font-bold text-navy hover:bg-navy hover:text-on-dark">Submit another enquiry</button>
      </div>
    );
  }

  const err = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-3xl bg-card p-7 shadow-soft sm:grid-cols-2 sm:p-10">
      <Field label="Parent Name" id="parentName" error={errors["parentName"]} required>
        <input id="parentName" autoComplete="name" className={inputCls} value={values.parentName} onChange={set("parentName")} maxLength={100} {...err("parentName")} />
      </Field>
      <Field label="Child Name" id="childName" error={errors["childName"]} required>
        <input id="childName" className={inputCls} value={values.childName} onChange={set("childName")} maxLength={100} {...err("childName")} />
      </Field>
      <Field label="Parent Phone Number" id="phone" error={errors["phone"]} required>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" className={inputCls} value={values.phone} onChange={set("phone")} maxLength={16} {...err("phone")} />
      </Field>
      <Field label="Email Address" id="email" error={errors["email"]}>
        <input id="email" type="email" autoComplete="email" className={inputCls} value={values.email} onChange={set("email")} maxLength={255} {...err("email")} />
      </Field>
      <Field label="Class Applying For" id="classApplying" error={errors["classApplying"]} required>
        <select id="classApplying" className={inputCls} value={values.classApplying} onChange={set("classApplying")} {...err("classApplying")}>
          <option value="">Select a class</option>
          {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Academic Year" id="academicYear" error={errors["academicYear"]} required>
        <select id="academicYear" className={inputCls} value={values.academicYear} onChange={set("academicYear")} {...err("academicYear")}>
          {YEAR_OPTIONS.map((y) => <option key={y}>{y}</option>)}
        </select>
      </Field>
      <Field label="Message" id="message" error={errors["message"]} className="sm:col-span-2">
        <textarea id="message" rows={4} className={inputCls} value={values.message} onChange={set("message")} maxLength={1000} placeholder="Anything you'd like us to know?" {...err("message")} />
      </Field>
      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive sm:col-span-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {serverError} You can also call {SCHOOL.phone}.
        </p>
      )}
      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Your details are stored securely and used only to respond to your enquiry.</p>
        <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-3.5 font-bold text-navy-deep transition hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-60 sm:w-auto">
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Submit Enquiry <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
