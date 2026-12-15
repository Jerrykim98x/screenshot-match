import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";

import { EmptyState } from "@/components/brand/EmptyState";
import { FoxSays } from "@/components/brand/FoxSays";
import { SampleBadge, SampleNotice } from "@/components/brand/SampleNotice";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { BirthSummary } from "@/components/saju/BirthSummary";
import { ElementBars, PillarTable } from "@/components/saju/SajuCharts";
import { Button } from "@/components/ui/button";
import { FULL_REPORT_TOPICS } from "@/data/sample-preview";
import { isBirthInfoComplete } from "@/lib/saju/birth-form";
import { useBirthInfo } from "@/lib/saju/birth-store";
import { FULL_REPORT_PRICE_WON, formatWon, getSajuPreview } from "@/lib/saju/saju-service";

const TITLE = "무료 사주 미리보기 | 달빛서재";
const DESCRIPTION = "여우 서재지기가 먼저 건네는 짧은 이야기. 기본 정보와 간단한 성격 이야기를 미리 만나 보세요.";

export const Route = createFileRoute("/saju/preview")({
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
  component: SajuPreviewPage,
});

function SajuPreviewPage() {
  const { info, ready } = useBirthInfo();

  if (!ready) {
    return (
      <PageContainer width="narrow" className="py-24 text-center text-muted-foreground">
        <p role="status">책을 펼치는 중이에요…</p>
      </PageContainer>
    );
  }

  if (!isBirthInfoComplete(info)) {
    return (
      <PageContainer width="narrow" className="pb-6 pt-4">
        <BackButton />
        <h1 className="sr-only">무료 사주 미리보기</h1>
        <div className="mt-6">
          <EmptyState
            title="아직 펼칠 책을 찾지 못했어요"
            description="생년월일과 태어난 시간을 먼저 알려 주시면, 미리보기를 보여 드릴게요."
            action={
              <Button asChild variant="brand" size="xl" className="w-full">
                <Link to="/saju/input">사주 정보 입력하기</Link>
              </Button>
            }
          />
        </div>
      </PageContainer>
    );
  }

  const preview = getSajuPreview(info);
  const name = info.name.trim();
  const price = formatWon(FULL_REPORT_PRICE_WON);

  return (
    <PageContainer width="narrow" className="pb-6 pt-4">
      <BackButton />

      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">무료 미리보기</p>
      <h1 className="mt-1 text-[1.75rem] font-bold text-ink">{name}님의 첫 장</h1>

      <FoxSays className="mt-5">
        {name}님, 어서 오세요. 본격적인 이야기에 앞서 화면이 어떻게 구성되는지 먼저 보여 드릴게요.
      </FoxSays>

      {preview.isSample ? <SampleNotice className="mt-5" /> : null}

      <section aria-labelledby="preview-basic" className="paper-card mt-5 p-5 sm:p-7">
        <h2 id="preview-basic" className="text-xl font-bold text-ink">
          나의 사주 기본 정보
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">직접 입력하신 내용이에요.</p>
        <BirthSummary info={info} className="mt-4" />
        <Link
          to="/saju/input"
          search={{ step: 1 }}
          className="mt-3 inline-flex h-11 items-center text-[0.9375rem] font-semibold text-primary underline underline-offset-4"
        >
          정보 수정하기
        </Link>
      </section>

      <section aria-labelledby="preview-chart" className="paper-card mt-4 p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 id="preview-chart" className="min-w-0 text-xl font-bold text-ink">
            일간과 오행 구성
          </h2>
          <SampleBadge />
        </div>
        <div className="mt-4 rounded-2xl bg-gold-soft/60 p-4">
          <p className="text-sm font-medium text-gold-deep">일간 (나를 상징하는 글자)</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {preview.dayMaster.name} <span className="text-primary">{preview.dayMaster.hanja}</span>
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-foreground">{preview.dayMaster.summary}</p>
        </div>
        <h3 className="mt-6 font-sans text-base font-semibold text-ink">사주 여덟 글자</h3>
        <PillarTable pillars={preview.pillars} className="mt-3" />
        <h3 className="mt-6 font-sans text-base font-semibold text-ink">오행 구성</h3>
        <ElementBars elements={preview.elements} className="mt-3" />
      </section>

      <section aria-labelledby="preview-personality" className="paper-card mt-4 p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 id="preview-personality" className="min-w-0 text-xl font-bold text-ink">
            간단한 성격 이야기
          </h2>
          <SampleBadge />
        </div>
        <div className="mt-4 flex flex-col gap-4 text-base leading-[1.85] text-foreground">
          {preview.personality.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h3 className="mt-6 font-sans text-base font-semibold text-ink">대표적인 특징</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {preview.traits.map((trait) => (
            <li
              key={trait}
              className="rounded-full border border-gold/60 bg-gold-soft/60 px-3.5 py-1.5 text-sm font-medium text-ink"
            >
              {trait}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="preview-full" className="night-surface mt-4 overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">전체 분석</p>
        <h2 id="preview-full" className="mt-2 text-2xl font-bold text-ivory">
          남은 열두 장의 이야기
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ivory/75">
          전체 분석에서는 아래 주제를 한 장씩 차분히 읽어 드려요.
        </p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {FULL_REPORT_TOPICS.map((topic) => (
            <li
              key={topic}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-xl bg-ivory/8 px-3.5 py-2.5 text-[0.9375rem] text-ivory/90"
            >
              <Lock className="size-4 text-gold" aria-hidden="true" />
              {topic}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-ivory/15 pt-5">
          <p className="text-sm text-ivory/75">전체 사주 분석</p>
          <p className="font-display text-3xl font-bold text-gold">{price}</p>
        </div>
        <Button asChild variant="gold" size="xl" className="mt-5 w-full">
          <Link to="/checkout">
            {price}으로 전체 분석 보기
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <p className="mt-3 text-center text-sm text-ivory/65">결제 기능은 준비 중이에요. 다음 화면에서 안내해 드려요.</p>
      </section>
    </PageContainer>
  );
}
