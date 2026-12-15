import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { FoxSays } from "@/components/brand/FoxSays";
import { cn } from "@/lib/utils";
import type { ReportSection } from "@/types/saju";

interface ReportSectionCardProps {
  section: ReportSection;
  open: boolean;
  onToggle: () => void;
  /** Extra content shown before the paragraphs (charts, tables). */
  children?: ReactNode;
}

/** One chapter of the report: a foldable paper card with the fox's note and the essay. */
export function ReportSectionCard({ section, open, onToggle, children }: ReportSectionCardProps) {
  const panelId = `${section.id}-panel`;
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="paper-card scroll-mt-24">
      <h2 id={`${section.id}-title`} className="font-sans">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 rounded-[inherit] p-5 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:p-7"
        >
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft font-display text-base font-bold text-gold-deep ring-1 ring-gold/50"
          >
            {section.number}
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl font-bold leading-snug text-ink">{section.title}</span>
            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{section.subtitle}</span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn("size-5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
          />
        </button>
      </h2>
      <div id={panelId} hidden={!open} className="px-5 pb-6 sm:px-7 sm:pb-8">
        <FoxSays variant="note">{section.foxNote}</FoxSays>
        {children ? <div className="mt-5">{children}</div> : null}
        <div className="mt-5 flex flex-col gap-5 text-[1.0625rem] leading-[1.9] text-foreground">
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {section.highlights ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {section.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-gold/60 bg-gold-soft/60 px-3.5 py-1.5 text-sm font-medium text-ink"
              >
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
