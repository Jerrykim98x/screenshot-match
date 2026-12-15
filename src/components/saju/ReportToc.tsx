import type { ReportSection } from "@/types/saju";

interface ReportTocProps {
  sections: ReportSection[];
  onSelect: (id: string) => void;
  label: string;
}

/** Table of contents; each entry opens its chapter and scrolls to it. */
export function ReportToc({ sections, onSelect, label }: ReportTocProps) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-col">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              onClick={() => onSelect(section.id)}
              className="grid min-h-11 w-full cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-1 rounded-xl px-2 py-1.5 text-left text-[0.9375rem] text-foreground transition-colors hover:bg-accent hover:text-ink focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-display text-sm font-bold text-gold-deep">{section.number}</span>
              <span className="min-w-0">{section.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
