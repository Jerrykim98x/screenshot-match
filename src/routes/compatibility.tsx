import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ComingSoonDialog } from "@/components/brand/ComingSoonDialog";
import { Fox } from "@/components/brand/Fox";
import { FoxSays } from "@/components/brand/FoxSays";
import { PairGuide, TopicList } from "@/components/brand/PairGuide";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";

const TITLE = "커플 궁합 | 달빛서재";
const DESCRIPTION =
  "우리는 어떤 인연일까요? 두 사람의 생년월일로 서로의 기질과 관계의 결을 살펴보는 달빛서재 커플 궁합.";

const TOPICS = [
  { title: "두 사람의 기질", body: "각자 타고난 성향이 어떻게 닮았고, 어떻게 다른지 살펴봐요." },
  { title: "서로 끌리는 이유", body: "처음 마음이 움직인 지점과 서로에게 느끼는 매력을 읽어요." },
  { title: "대화와 표현 방식", body: "마음을 전하는 방법의 차이와, 오해를 줄이는 말하기를 안내해요." },
  { title: "다툼이 생기는 지점", body: "자주 부딪히는 주제와 그럴 때 도움이 되는 태도를 짚어 드려요." },
  { title: "서로를 채워 주는 부분", body: "한 사람에게 부족한 기운을 다른 사람이 어떻게 보완하는지 봐요." },
  { title: "함께 걷는 길", body: "오래 편안한 관계를 위해 두 사람이 기억하면 좋은 이야기를 전해요." },
] as const;

export const Route = createFileRoute("/compatibility")({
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
  component: CompatibilityPage,
});

function StartButton() {
  return (
    <ComingSoonDialog
      title="커플 궁합은 준비 중이에요"
      description="두 사람의 정보를 입력하는 화면을 정성껏 만들고 있어요. 그동안 나의 사주를 먼저 만나 보시겠어요?"
      trigger={
        <Button variant="brand" size="xl" className="w-full max-w-xs">
          시작하기
          <ArrowRight aria-hidden="true" />
        </Button>
      }
    />
  );
}

function CompatibilityPage() {
  return (
    <>
      <PageContainer className="pt-4">
        <BackButton />
        <section className="mx-auto mt-2 max-w-2xl text-center">
          <Fox pose="couple" priority className="mx-auto w-full max-w-sm" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">커플 궁합</p>
          <h1 className="mt-2 text-[2rem] font-bold text-ink sm:text-5xl">우리는 어떤 인연일까요?</h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            좋고 나쁨을 가르는 점수가 아니라, 두 사람이 서로를 더 잘 이해하도록 돕는 이야기를 준비하고 있어요.
          </p>
          <div className="mt-7 flex flex-col items-center gap-3">
            <StartButton />
            <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
              준비 중 · 곧 만나요
            </p>
          </div>
        </section>
      </PageContainer>

      <section className="py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="입력 안내"
            title="두 사람의 정보가 필요해요"
            description="나와 상대방의 태어난 날을 알려 주시면 돼요. 상대방의 태어난 시간은 몰라도 괜찮아요."
          />
          <div className="mx-auto mt-9 max-w-3xl">
            <PairGuide firstLabel="나의 정보" secondLabel="상대방의 정보" />
          </div>
        </PageContainer>
      </section>

      <section className="py-12 md:py-16">
        <PageContainer>
          <SectionHeading eyebrow="분석 항목" title="이런 이야기를 읽어 드려요" />
          <div className="mt-9">
            <TopicList topics={TOPICS} />
          </div>
        </PageContainer>
      </section>

      <section className="pt-6">
        <PageContainer width="reading" className="flex flex-col items-center text-center">
          <FoxSays className="w-full max-w-xl text-left">
            궁합 책은 아직 엮는 중이에요. 준비되는 동안 나의 사주부터 읽어 보면, 인연 이야기도 더 깊이 와닿을 거예요.
          </FoxSays>
          <div className="mt-7 flex w-full justify-center">
            <StartButton />
          </div>
        </PageContainer>
      </section>
    </>
  );
}
