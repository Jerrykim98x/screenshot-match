import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-xl text-center" : "max-w-xl", className)}>
      {eyebrow ? (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{eyebrow}</p>
      ) : null}
      <Tag
        className={cn(
          "font-bold text-ink",
          Tag === "h1" ? "text-[1.75rem] sm:text-4xl" : "text-2xl sm:text-[1.875rem]",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
