import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ListOrdered } from "lucide-react";
import { useState } from "react";

import { Fox } from "@/components/brand/Fox";
import { Divider } from "@/components/brand/Ornaments";
import { SampleBadge, SampleNotice } from "@/components/brand/SampleNotice";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { BirthSummary } from "@/components/saju/BirthSummary";
import { ReportSectionCard } from "@/components/saju/ReportSectionCard";
import { ReportToc } from "@/components/saju/ReportToc";
import { ElementBars, PillarTable } from "@/components/saju/SajuCharts";
import { Button } from "@/components/ui/button";
import { isBirthInfoComplete } from "@/lib/saju/birth-form";
import { useBirthInfo } from "@/lib/saju/birth-store";
import { getSajuPreview, getSajuReport } from "@/lib/saju/saju-service";
import { cn } from "@/lib/utils";

const TITLE = "전체 사주 리포트 예시 | 달빛서재";
const DESCRIPTION =
  "본질과 성격, 사랑, 재물, 직업, 대운과 2027년 운세까지. 달빛서재 전체 사주 리포트의 구성을 예시로 살펴보세요.";

export const Route = createFileRoute("/saju/report")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SajuReportPage,
});

function SajuReportPage() {
  const { info, ready } = useBirthInfo();
  const sections = getSajuReport(info);
  const chart = getSajuPreview(info);
  const allIds = sections.map((section) => section.id);
  const [openIds, setOpenIds] = useState<string[]>(allIds);
  const [tocOpen, setTocOpen] = useState(false);

  const hasInfo = ready && isBirthInfoComplete(info);
  const reader = hasInfo ? `${info.name.trim()}님` : "달빛 손님";
  const allOpen = openIds.length === allIds.length;

  const toggle = (id: string) => {
    setOpenIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const jumpTo = (id: string) => {
    setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
    setTocOpen(false);
    // Wait for the chapter to unfold so the scroll lands on its final position.
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <PageContainer className="pb-6 pt-4">
      <BackButton />

      <header className="mx-auto mt-4 max-w-3xl text-center">
        <Fox pose="reading" priority className="mx-auto w-36 sm:w-44" />
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">전체 사주 리포트</p>
        <h1 className="mt-2 text-[1.875rem] font-bold text-ink sm:text-4xl">{reader}의 사주 이야기</h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
          열세 장으로 엮은 한 권의 책이에요. 천천히, 편한 순서로 읽어 주세요.
        </p>
        <Divider className="mt-6" />
        <SampleNotice
          className="mt-6 text-left"
          detail="아래 글은 실제 분석 결과가 아니라, 리포트의 구성과 분위기를 보여 드리기 위한 예시예요."
        />
      </header>

      <div className="mx-auto mt-8 grid max-w-3xl gap-6 lg:max-w-none lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="paper-card sticky top-24 p-4">
            <p className="px-2 pb-2 font-display text-base font-bold text-ink">목차</p>
            <ReportToc sections={sections} onSelect={jumpTo} label="리포트 목차" />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="paper-card lg:hidden">
            <button
              type="button"
              aria-expanded={tocOpen}
              aria-controls="mobile-toc"
              onClick={() => setTocOpen((value) => !value)}
              className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[inherit] px-5 py-4 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ListOrdered className="size-5 text-gold-deep" aria-hidden="true" />
              <span className="font-display text-base font-bold text-ink">목차 보기</span>
              <ChevronDown
                aria-hidden="true"
                className={cn("size-5 text-muted-foreground transition-transform", tocOpen && "rotate-180")}
              />
            </button>
            <div id="mobile-toc" hidden={!tocOpen} className="px-3 pb-4">
              <ReportToc sections={sections} onSelect={jumpTo} label="리포트 목차 (모바일)" />
            </div>
          </div>

          <div className="mt-4 flex justify-end lg:mt-0">
            <button
              type="button"
              onClick={() => setOpenIds(allOpen ? [] : allIds)}
              className="inline-flex h-11 cursor-pointer items-center rounded-full px-4 text-[0.9375rem] font-semibold text-primary hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              {allOpen ? "모두 접기" : "모두 펼치기"}
            </button>
          </div>

          <div className="mt-2 flex flex-col gap-4">
            {sections.map((section) => (
              <ReportSectionCard
                key={section.id}
                section={section}
                open={openIds.includes(section.id)}
                onToggle={() => toggle(section.id)}
              >
                {section.id === "basic" ? (
                  <div className="flex flex-col gap-5">
                    {hasInfo ? (
                      <BirthSummary info={info} />
                    ) : (
                      <p className="rounded-2xl border border-border bg-background/60 px-4 py-3 text-[0.9375rem] text-muted-foreground">
                        아직 입력된 생년월일이 없어요.{" "}
                        <Link to="/saju/input" className="font-semibold text-primary underline underline-offset-4">
                          정보 입력하기
                        </Link>
                      </p>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-sans text-base font-semibold text-ink">사주 여덟 글자</h3>
                        <SampleBadge />
                      </div>
                      <PillarTable pillars={chart.pillars} className="mt-3" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-sans text-base font-semibold text-ink">오행 구성</h3>
                        <SampleBadge />
                      </div>
                      <ElementBars elements={chart.elements} className="mt-3" />
                    </div>
                  </div>
                ) : null}
              </ReportSectionCard>
            ))}
          </div>

          <section aria-labelledby="report-next" className="night-surface mt-8 rounded-[1.75rem] p-6 text-center sm:p-9">
            <h2 id="report-next" className="text-2xl font-bold text-ivory">
              다음 이야기도 궁금하신가요?
            </h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ivory/75">
              오늘 하루의 흐름을 가볍게 읽어 보거나, 소중한 사람과의 인연을 살펴보세요.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <Button asChild variant="gold" size="xl">
                <Link to="/daily">
                  오늘의 운세 보기
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="soft" size="xl">
                <Link to="/compatibility">커플 궁합 알아보기</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>
    </PageContainer>
  );
}
