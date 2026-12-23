import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, Phone, MessageCircle, Loader2, CheckCircle2, AlertCircle, Send, Instagram } from "lucide-react";
import { contactSchema } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { SCHOOL } from "@/lib/site";
import { Field, inputCls } from "./fields";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const empty = { parentName: "", phone: "", email: "", message: "" };

function ContactForm() {
  const submit = useServerFn(submitEnquiry);
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV((s) => ({ ...s, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ kind: "contact", ...v });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      return setErrors(errs);
    }
    setStatus("sending");
    try {
      await submit({ data: parsed.data });
      setStatus("done"); setV(empty);
    } catch (err) {
      setStatus("error"); setMsg(err instanceof Error && err.message ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") return (
    <div role="status" className="flex h-full flex-col items-center justify-center rounded-3xl bg-card p-10 text-center shadow-soft">
      <CheckCircle2 className="h-14 w-14 text-royal" />
      <h3 className="mt-5 text-xl font-bold text-navy">Message received — thank you!</h3>
      <p className="mt-2 text-muted-foreground">We'll get back to you shortly.</p>
      <button onClick={() => setStatus("idle")} className="mt-6 font-bold text-royal">Send another message</button>
    </div>
  );

  const a = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `c-${k}-err` : undefined });
  return (
    <form noValidate onSubmit={onSubmit} className="grid min-w-0 gap-5 rounded-3xl bg-card p-7 shadow-soft sm:p-9">
      <h3 className="text-xl font-bold text-navy">Send us a message</h3>
      <Field label="Your Name" id="c-parentName" error={errors["parentName"]} required><input id="c-parentName" className={inputCls} value={v.parentName} onChange={set("parentName")} maxLength={100} {...a("parentName")} /></Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" id="c-phone" error={errors["phone"]} required><input id="c-phone" type="tel" className={inputCls} value={v.phone} onChange={set("phone")} maxLength={16} {...a("phone")} /></Field>
        <Field label="Email" id="c-email" error={errors["email"]}><input id="c-email" type="email" className={inputCls} value={v.email} onChange={set("email")} maxLength={255} {...a("email")} /></Field>
      </div>
      <Field label="Message" id="c-message" error={errors["message"]} required><textarea id="c-message" rows={4} className={inputCls} value={v.message} onChange={set("message")} maxLength={1000} {...a("message")} /></Field>
      {status === "error" && <p role="alert" className="flex gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{msg}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-bold text-on-dark transition hover:bg-royal disabled:opacity-60 sm:w-auto sm:justify-self-start">
        {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send Message</>}
      </button>
    </form>
  );
}

export function Contact({ showHeading = true }: { showHeading?: boolean }) {
  const cards = [
    { icon: Phone, label: "Call us", value: SCHOOL.phone, href: SCHOOL.phoneHref },
    { icon: Mail, label: "Email us", value: SCHOOL.email, href: `mailto:${SCHOOL.email}` },
    { icon: Instagram, label: "Instagram", value: SCHOOL.instagramHandle, href: SCHOOL.instagram, external: true },
    { icon: MessageCircle, label: "WhatsApp enquiry", value: "Chat with admissions", href: SCHOOL.whatsapp, external: true },
    { icon: MapPin, label: "Visit us", value: SCHOOL.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapsQuery)}`, external: true },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        {showHeading && <SectionHeading eyebrow="Contact" title={<>We'd Love to <span className="text-royal">Meet You.</span></>} intro="Visit our campus in Falaknuma, call our office, or drop us a message — we're happy to help." />}
        <div className={`grid gap-8 lg:grid-cols-5 ${showHeading ? "mt-14" : ""}`}>
          <Reveal className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <div className="flex min-w-0 items-center justify-between gap-4 rounded-3xl bg-navy p-7 text-on-dark">
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold">eKIDZ High School</h3>
                <p className="mt-1 text-sm text-on-dark/70">Co-educational English-medium · Nursery to Grade 10</p>
              </div>
              <a
                href={SCHOOL.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow eKIDZ High School on Instagram"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-on-dark/10 text-gold transition hover:bg-gold hover:text-navy-deep"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            {cards.map(({ icon: Icon, label, value, href, external }) => (
              <a key={label} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex min-w-0 items-start gap-4 rounded-2xl border bg-card p-5 transition hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy transition group-hover:bg-gold"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span><span className="mt-1 block break-words font-semibold text-navy">{value}</span></span>
              </a>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:col-span-3"><ContactForm /></Reveal>
        </div>
        <Reveal className="mt-8 overflow-hidden rounded-3xl shadow-soft">
          <iframe
            title="eKIDZ High School location on Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapsQuery)}&output=embed`}
            className="h-[22rem] w-full border-0 sm:h-[26rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}
