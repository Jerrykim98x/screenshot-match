import { cn } from "@/lib/utils";

interface OrnamentProps {
  className?: string;
}

export function Star({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("fill-gold", className)}>
      <path d="M12 0c.9 6.6 4.4 10.6 12 12-7.6 1.4-11.1 5.4-12 12-.9-6.6-4.4-10.6-12-12C7.6 10.6 11.1 6.6 12 0Z" />
    </svg>
  );
}

export function Crescent({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("fill-gold", className)}>
      <path d="M20.5 15.2A9.5 9.5 0 0 1 8.8 3.5a.7.7 0 0 0-.9-.9A10.5 10.5 0 1 0 21.4 16.1a.7.7 0 0 0-.9-.9Z" />
    </svg>
  );
}

export function Cloud({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 120 48" aria-hidden="true" className={cn("fill-secondary", className)}>
      <path d="M22 44a14 14 0 0 1-2-27.8A20 20 0 0 1 58 10a16 16 0 0 1 27 6 14 14 0 0 1 13 28Z" />
    </svg>
  );
}

/** Thin gold rule with a small crescent, used between sections. */
export function Divider({ className }: OrnamentProps) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-12 bg-gold/60" />
      <Crescent className="size-3.5" />
      <span className="h-px w-12 bg-gold/60" />
    </div>
  );
}

/** Soft glowing moon disc with twinkling stars; sits behind a mascot. */
export function MoonHalo({ className }: OrnamentProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-soft shadow-[0_0_80px_20px_var(--gold-soft)]" />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/50" />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[98%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/30" />
      <Star className="twinkle absolute left-[6%] top-[14%] size-4" />
      <Star className="twinkle absolute right-[8%] top-[8%] size-6 [animation-delay:1.2s]" />
      <Star className="twinkle absolute right-[2%] top-[46%] size-3 [animation-delay:2.1s]" />
      <Star className="twinkle absolute bottom-[16%] left-[2%] size-3 [animation-delay:0.6s]" />
      <Cloud className="absolute -left-[4%] bottom-[6%] w-[34%] opacity-90" />
      <Cloud className="absolute -right-[2%] bottom-[18%] w-[26%] opacity-80" />
    </div>
  );
}
