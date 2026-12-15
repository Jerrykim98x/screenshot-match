import { Info } from "lucide-react";

import { cn } from "@/lib/utils";

interface SampleNoticeProps {
  className?: string;
  /** Extra sentence after the fixed label. */
  detail?: string;
}

/** Fixed wording: every sample screen must say it is not a real calculation. */
export function SampleNotice({
  className,
  detail = "실제 사주를 계산한 결과가 아니며, 화면 구성을 보여 드리기 위한 내용이에요.",
}: SampleNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-2xl border border-dashed border-gold bg-gold-soft/70 px-4 py-3 text-sm leading-relaxed text-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 size-4.5 shrink-0 text-gold-deep" aria-hidden="true" />
      <p>
        <strong className="font-semibold">디자인 미리보기용 예시 데이터</strong>
        <span className="text-muted-foreground"> · {detail}</span>
      </p>
    </div>
  );
}

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-gold bg-gold-soft px-2.5 py-0.5 text-xs font-semibold text-gold-deep",
        className,
      )}
    >
      예시
    </span>
  );
}
