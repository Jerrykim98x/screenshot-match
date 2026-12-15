import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ComingSoonDialog } from "@/components/brand/ComingSoonDialog";
import { Fox } from "@/components/brand/Fox";
import { FoxSays } from "@/components/brand/FoxSays";
import { Star } from "@/components/brand/Ornaments";
import { PairGuide, TopicList } from "@/components/brand/PairGuide";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";

const TITLE = "재회 사주 | 달빛서재";
const DESCRIPTION =
  "끝난 인연에도 아직 읽지 못한 이야기가 있을까요? 지나간 관계의 결과 갈등의 패턴을 차분히 돌아보는 달빛서재 재회 사주.";

const TOPICS = [
  { title: "관계의 특징", body: "두 사람이 함께일 때 어떤 분위기와 결을 가진 관계였는지 돌아봐요." },
  { title: "갈등의 패턴", body: "비슷한 이유로 반복되던 다툼이 어디에서 시작되었는지 살펴봐요." },
  { title: "서로에게 남긴 것", body: "그 시간이 각자에게 어떤 배움과 흔적을 남겼는지 읽어요." },
  { title: "지금의 내 마음", body: "그리움과 미련, 후회를 구분해 보며 내 마음을 정리하도록 도와요." },
  { title: "관계를 돌아보는 질문", body: "다시 닿든 아니든, 다음 걸음을 위해 스스로에게 물어볼 질문을 건네요." },
  { title: "나를 돌보는 방법", body: "어떤 선택을 하든 흔들리지 않도록, 나를 먼저 챙기는 방법을 전해요." },
] as const;

export const Route = createFileRoute("/reunion")({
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
  component: ReunionPage,
});

function StartButton({ variant }: { variant: "gold" | "brand" }) {
  return (
    <ComingSoonDialog
      title="재회 사주는 준비 중이에요"
      description="지나간 인연을 조심스럽게 돌아볼 수 있도록 정성껏 준비하고 있어요. 그동안 나의 사주를 먼저 만나 보시겠어요?"
      trigger={
        <Button variant={variant} size="xl" className="w-full max-w-xs">
          시작하기
          <ArrowRight aria-hidden="true" />
        </Button>
      }
    />
  );
}

function ReunionPage() {
  return (
    <>
      <PageContainer className="pt-4">
        <BackButton />
        <section className="night-surface relative mt-2 overflow-hidden rounded-[2rem] px-6 pb-10 pt-8 text-center sm:px-10 sm:pb-14">
          <Star className="twinkle absolute left-[8%] top-[10%] size-3" />
          <Star className="twinkle absolute right-[10%] top-[16%] size-4 [animation-delay:1.4s]" />
          <Star className="twinkle absolute left-[16%] top-[42%] size-2.5 [animation-delay:2.2s]" />
          <Fox pose="moon" priority className="relative mx-auto w-full max-w-sm" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">재회 사주</p>
          <h1 className="mx-auto mt-2 max-w-xl text-[1.75rem] font-bold leading-[1.4] text-ivory sm:text-4xl sm:leading-[1.35]">
            끝난 인연에도 아직 읽지 못한 이야기가 있을까요?
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ivory/75">
            그 사람과의 시간을 조용히 다시 펼쳐 보고, 내 마음이 어디에 머물러 있는지 살펴보는 책이에요.
          </p>
          <div className="mt-7 flex flex-col items-center gap-3">
            <StartButton variant="gold" />
            <p className="inline-flex rounded-full bg-ivory/10 px-3 py-1 text-xs font-semibold text-gold ring-1 ring-gold/40">
              준비 중 · 곧 만나요
            </p>
          </div>
        </section>
      </PageContainer>

      <section className="pt-10">
        <PageContainer width="reading">
          <FoxSays>
            이 책은 다시 만나게 될지를 점치지 않아요. 다만 지나간 관계를 돌아보며, 당신의 마음이 조금 더 편안해지도록
            곁에서 함께 읽어 드릴게요.
          </FoxSays>
        </PageContainer>
      </section>

      <section className="py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="입력 안내"
            title="두 사람의 정보가 필요해요"
            description="나와 그 사람의 태어난 날을 알려 주시면 돼요. 정확한 시간까지는 몰라도 괜찮아요."
          />
          <div className="mx-auto mt-9 max-w-3xl">
            <PairGuide firstLabel="나의 정보" secondLabel="그 사람의 정보" />
          </div>
        </PageContainer>
      </section>

      <section className="py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="분석 항목"
            title="이렇게 돌아봐요"
            description="결과를 단정하지 않고, 관계를 이해하는 데 필요한 이야기만 담아요."
          />
          <div className="mt-9">
            <TopicList topics={TOPICS} />
          </div>
        </PageContainer>
      </section>

      <section className="pt-6">
        <PageContainer width="reading" className="flex justify-center">
          <StartButton variant="brand" />
        </PageContainer>
      </section>
    </>
  );
}
