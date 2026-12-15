import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Coins, Heart, Users } from "lucide-react";
import { useEffect, useState } from "react";
import type { ComponentType, SVGProps } from "react";

import { Fox } from "@/components/brand/Fox";
import { FoxSays } from "@/components/brand/FoxSays";
import { SampleNotice } from "@/components/brand/SampleNotice";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { getDailyFortune } from "@/lib/saju/saju-service";
import type { DailyCategory } from "@/types/saju";

const TITLE = "오늘의 운세 | 달빛서재";
const DESCRIPTION =
  "연애, 재물, 일, 인간관계. 오늘 하루의 흐름을 여우 서재지기와 함께 가볍게 읽어 보세요. 달빛서재 오늘의 운세.";

const ICONS: Record<DailyCategory["id"], ComponentType<SVGProps<SVGSVGElement>>> = {
  love: Heart,
  money: Coins,
  work: Briefcase,
  people: Users,
};

export const Route = createFileRoute("/daily")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DailyPage,
});

function DailyPage() {
  const fortune = getDailyFortune();
  // The date depends on the visitor's clock, so it is filled in after the page loads.
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(
        new Date(),
      ),
    );
  }, []);

  return (
    <PageContainer width="reading" className="pb-6 pt-4">
      <BackButton />

      <header className="mt-2 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">오늘의 운세</p>
          <h1 className="mt-2 text-[2rem] font-bold text-ink sm:text-4xl">오늘 하루의 작은 길잡이</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            하루를 시작하기 전, 여우 서재지기가 건네는 짧은 쪽지예요.
          </p>
          <p className="mt-3 min-h-6 text-[0.9375rem] font-semibold text-primary">{today}</p>
        </div>
        <Fox pose="greeting" priority className="mx-auto w-36 sm:order-last sm:w-44" />
      </header>

      {fortune.isSample ? (
        <SampleNotice
          className="mt-6"
          detail="매일 바뀌는 운세는 준비 중이에요. 지금은 화면 구성을 보여 드리는 예시 내용이에요."
        />
      ) : null}

      <section aria-labelledby="daily-overall" className="night-surface mt-5 rounded-[1.75rem] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">오늘의 전체 흐름</p>
        <h2 id="daily-overall" className="mt-2 text-2xl font-bold leading-snug text-ivory">
          {fortune.overallHeadline}
        </h2>
        <p className="mt-3 text-base leading-[1.85] text-ivory/80">{fortune.overallBody}</p>
        <dl className="mt-6 grid gap-2.5 sm:grid-cols-3">
          {[
            { label: "오늘의 한마디", value: fortune.keyword },
            { label: "행운의 색", value: fortune.luckyColor },
            { label: "좋은 시간", value: fortune.luckyTime },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-ivory/8 px-4 py-3 ring-1 ring-ivory/10">
              <dt className="text-xs font-medium text-gold">{item.label}</dt>
              <dd className="mt-0.5 text-[0.9375rem] font-semibold text-ivory">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="분야별 운세" className="mt-4 grid gap-4 sm:grid-cols-2">
        {fortune.categories.map((category) => {
          const Icon = ICONS[category.id];
          return (
            <article key={category.id} className="paper-card p-5 sm:p-6">
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-gold-soft ring-1 ring-gold/50">
                  <Icon className="size-5 text-gold-deep" aria-hidden="true" />
                </span>
                <h2 className="font-sans text-lg font-bold text-ink">{category.label}</h2>
                <p className="font-display text-2xl font-bold text-primary">
                  {category.score}
                  <span className="ml-0.5 font-sans text-sm font-medium text-muted-foreground">점</span>
                </p>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
                <div className="h-full rounded-full bg-gold" style={{ width: `${category.score}%` }} />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-ink">{category.headline}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{category.body}</p>
            </article>
          );
        })}
      </section>

      <section className="mt-8">
        <FoxSays>
          오늘의 운세는 모두에게 건네는 가벼운 쪽지예요. 나만의 이야기가 궁금하다면, 태어난 날로 읽는 사주를 만나
          보세요.
        </FoxSays>
        <div className="mt-6 flex flex-col items-center gap-3">
          <Button asChild variant="brand" size="xl" className="w-full max-w-xs">
            <Link to="/saju/input">
              나의 사주 알아보기
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <p className="text-sm font-medium text-gold-deep">무료 미리보기 제공</p>
        </div>
      </section>
    </PageContainer>
  );
}
