import { Link } from "@tanstack/react-router";

import { BRAND } from "@/data/site";
import { cn } from "@/lib/utils";
import { Crescent } from "./Ornaments";

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link
      to="/"
      aria-label={`${BRAND.name} 홈으로`}
      className={cn(
        "inline-flex items-center gap-2 rounded-full py-1 outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          tone === "dark" ? "bg-ink" : "bg-ivory/10 ring-1 ring-gold/40",
        )}
      >
        <Crescent className="size-4.5" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.1875rem] font-bold tracking-tight",
            tone === "dark" ? "text-ink" : "text-ivory",
          )}
        >
          {BRAND.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.625rem] font-medium uppercase tracking-[0.18em]",
            tone === "dark" ? "text-gold-deep" : "text-gold",
          )}
        >
          {BRAND.englishName}
        </span>
      </span>
    </Link>
  );
}
