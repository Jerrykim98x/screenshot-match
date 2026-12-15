interface StepProgressProps {
  current: number;
  total: number;
  labels: readonly string[];
}

/** "2 / 4" plus a segmented bar. `current` is 1-based. */
export function StepProgress({ current, total, labels }: StepProgressProps) {
  return (
    <div
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-valuetext={`${total}단계 중 ${current}단계: ${labels[current - 1] ?? ""}`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-gold-deep">{labels[current - 1]}</p>
        <p className="text-sm font-medium text-muted-foreground">
          <span className="text-base font-bold text-ink">{current}</span> / {total}
        </p>
      </div>
      <div className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            className={`h-1.5 rounded-full transition-colors ${index < current ? "bg-primary" : "bg-secondary"}`}
          />
        ))}
      </div>
    </div>
  );
}
