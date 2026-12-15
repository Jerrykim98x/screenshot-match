import { cn } from "@/lib/utils";
import type { ElementKey, ElementShare, Pillar } from "@/types/saju";

const ELEMENT_BAR: Record<ElementKey, string> = {
  wood: "bg-chart-1",
  fire: "bg-chart-2",
  earth: "bg-chart-3",
  metal: "bg-chart-4",
  water: "bg-chart-5",
};

/** Four pillars shown as paired characters, right to left like a classical chart. */
export function PillarTable({ pillars, className }: { pillars: Pillar[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-4 gap-2 sm:gap-3", className)}>
      {pillars.map((pillar) => (
        <li key={pillar.title} className="rounded-2xl border border-border bg-background/70 px-1 py-3 text-center">
          <p className="text-xs font-semibold text-muted-foreground">{pillar.title}</p>
          <p className="mt-2 font-display text-[1.75rem] font-bold leading-none text-ink">{pillar.stem}</p>
          <p className="mt-1.5 font-display text-[1.75rem] font-bold leading-none text-primary">{pillar.branch}</p>
          <p className="mt-2 text-xs text-muted-foreground">{pillar.reading}</p>
        </li>
      ))}
    </ul>
  );
}

export function ElementBars({ elements, className }: { elements: ElementShare[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {elements.map((element) => (
        <li key={element.key} className="grid grid-cols-[3.25rem_minmax(0,1fr)_2.75rem] items-center gap-3">
          <span className="text-sm font-semibold text-ink">
            {element.label} <span className="font-display text-muted-foreground">{element.hanja}</span>
          </span>
          <span className="h-2.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
            <span
              className={cn("block h-full rounded-full", ELEMENT_BAR[element.key])}
              style={{ width: `${element.percent}%` }}
            />
          </span>
          <span className="text-right text-sm font-medium tabular-nums text-muted-foreground">
            {element.percent}%
          </span>
        </li>
      ))}
    </ul>
  );
}
