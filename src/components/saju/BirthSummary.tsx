import { formatBirthDate, formatBirthHour, formatGender } from "@/lib/saju/birth-form";
import { cn } from "@/lib/utils";
import type { BirthInfo } from "@/types/saju";

/** Read-only recap of what the visitor entered. */
export function BirthSummary({ info, className }: { info: BirthInfo; className?: string }) {
  const rows = [
    { label: "이름", value: info.name.trim() || "-" },
    { label: "성별", value: formatGender(info) },
    { label: "생년월일", value: formatBirthDate(info) },
    { label: "태어난 시간", value: formatBirthHour(info) },
    { label: "출생 지역", value: info.region || "-" },
  ];
  return (
    <dl className={cn("divide-y divide-border rounded-2xl border border-border bg-background/60", className)}>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 px-4 py-3 text-[0.9375rem]">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="min-w-0 font-medium text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
