import { Check } from "lucide-react";

const NEEDED = ["이름 또는 별명", "생년월일 (양력 · 음력)", "태어난 시간 (몰라도 괜찮아요)"];

interface PairGuideProps {
  firstLabel: string;
  secondLabel: string;
}

/** Explains what the two people will be asked for once the pair form opens. */
export function PairGuide({ firstLabel, secondLabel }: PairGuideProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[firstLabel, secondLabel].map((label, index) => (
        <div key={label} className="paper-card p-6">
          <span className="font-display text-sm font-bold text-gold-deep">0{index + 1}</span>
          <h3 className="mt-1 text-lg font-bold text-ink">{label}</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {NEEDED.map((item) => (
              <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 text-[0.9375rem] text-foreground">
                <Check className="mt-1 size-4 text-gold-deep" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

interface TopicListProps {
  topics: readonly { title: string; body: string }[];
}

export function TopicList({ topics }: TopicListProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((topic, index) => (
        <li key={topic.title} className="rounded-3xl bg-secondary/60 p-5">
          <span className="grid size-9 place-items-center rounded-full bg-ink font-display text-sm font-bold text-gold">
            {index + 1}
          </span>
          <h3 className="mt-3 text-lg font-bold text-ink">{topic.title}</h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{topic.body}</p>
        </li>
      ))}
    </ul>
  );
}
