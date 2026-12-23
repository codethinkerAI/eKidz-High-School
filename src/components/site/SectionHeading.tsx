import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow, title, intro, align = "left", dark = false, className,
}: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <span className={cn("eyebrow", dark && "text-gold", align === "center" && "justify-center")}>{eyebrow}</span>
      <h2 className={cn("mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.85rem]", dark ? "text-on-dark" : "text-navy")}>
        {title}
      </h2>
      {intro && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-on-dark/75" : "text-muted-foreground")}>{intro}</p>}
    </Reveal>
  );
}
