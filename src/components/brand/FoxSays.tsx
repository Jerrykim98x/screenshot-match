import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Fox } from "./Fox";

interface FoxSaysProps {
  children: ReactNode;
  className?: string;
  /** "note" is the compact in-card variant. */
  variant?: "bubble" | "note";
}

/** The fox librarian speaking: a small portrait with a speech bubble. */
export function FoxSays({ children, className, variant = "bubble" }: FoxSaysProps) {
  return (
    <div className={cn("grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3", className)}>
      <span
        className={cn(
          "grid shrink-0 place-items-center overflow-hidden rounded-full bg-gold-soft ring-1 ring-gold/50",
          variant === "bubble" ? "size-14" : "size-11",
        )}
      >
        <Fox pose="face" decorative className="size-full object-cover" />
      </span>
      <div
        className={cn(
          "relative min-w-0 rounded-2xl rounded-tl-sm border text-foreground",
          variant === "bubble"
            ? "border-border bg-ivory px-4 py-3.5 text-[0.9375rem] leading-relaxed shadow-soft"
            : "border-gold/40 bg-gold-soft/60 px-3.5 py-2.5 text-sm leading-relaxed",
        )}
      >
        <span className="mb-0.5 block text-xs font-semibold text-gold-deep">여우 서재지기</span>
        {children}
      </div>
    </div>
  );
}
