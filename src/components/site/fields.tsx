import { cn } from "@/lib/utils";

export const inputCls = "min-h-[48px] w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-navy outline-none transition placeholder:text-muted-foreground/70 focus:border-royal focus:ring-4 focus:ring-royal/15 aria-[invalid=true]:border-destructive";

export function Field({ label, id, error, required, children, className }: { label: string; id: string; error?: string | undefined; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">{label}{required && <span className="text-destructive"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
