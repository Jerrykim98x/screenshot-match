import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";

import { Fox } from "@/components/brand/Fox";
import { FoxSays } from "@/components/brand/FoxSays";
import { Divider, MoonHalo } from "@/components/brand/Ornaments";
import { ProductCard } from "@/components/brand/ProductCard";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ABOUT_POINTS, BRAND, FAQ_ITEMS, GUIDE_STEPS, PRIVACY_POINTS, PRODUCTS } from "@/data/site";

const TITLE = "달빛서재 | 태어난 순간부터 시작된 당신만의 이야기";
const DESCRIPTION =
  "당신은 어떤 운명을 가지고 태어났을까요? 여우 서재지기가 성격부터 사랑, 재물, 인생의 흐름까지 읽어 드려요. 무료 미리보기 제공.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <section className="overflow-hidden">
        <PageContainer className="grid items-center gap-6 pb-14 pt-8 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-24 md:pt-16">
          <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-xs md:order-2 md:max-w-md">
            <MoonHalo />
            <Fox pose="main" priority className="float-soft relative mx-auto w-[72%]" />
          </div>

          <div className="text-center md:order-1 md:text-left">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-3.5 py-1.5 text-xs font-semibold text-gold-deep">
              <Sparkles className="size-3.5" aria-hidden="true" />
              달빛 아래, 오래된 동양의 서재
            </p>
            <h1 className="mt-5 text-[2rem] font-bold leading-[1.3] text-ink sm:text-5xl sm:leading-[1.25]">
              당신은 어떤 운명을
              <br />
              가지고 태어났을까요?
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0">
              태어난 순간에 담긴 나만의 이야기. 성격부터 사랑, 재물, 인생의 흐름까지 만나보세요.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 md:items-start">
              <Button asChild variant="brand" size="xl" className="w-full max-w-xs">
                <Link to="/saju/input">
                  나의 사주 알아보기
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <p className="text-sm font-medium text-gold-deep">무료 미리보기 제공</p>
            </div>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="products-title" className="py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="서재의 책장"
            title={<span id="products-title">어떤 이야기가 궁금하신가요?</span>}
            description="여우 서재지기가 준비한 네 권의 책이에요. 마음이 가는 책을 골라 보세요."
          />
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="py-10 md:py-14">
        <PageContainer>
          <div className="night-surface grid items-center gap-6 overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 md:grid-cols-[1fr_auto] md:py-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{BRAND.englishName}</p>
              <p className="mt-3 font-display text-2xl font-bold leading-snug text-ivory sm:text-3xl">
                “{BRAND.slogan}”
              </p>
              <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-ivory/75">
                달빛서재는 달빛 아래 오래된 서재에서, 작은 여우가 사람들의 사주를 읽어 주는 따뜻하고
                신비로운 공간이에요.
              </p>
            </div>
            <Fox pose="reading" className="mx-auto w-44 md:w-56" />
          </div>
        </PageContainer>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-20 py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="서비스 소개"
            title={<span id="about-title">사주를 몰라도, 편안하게</span>}
            description="전통 명리학의 깊이는 그대로, 읽는 방법은 더 쉽고 다정하게 준비했어요."
          />
          <ul className="mt-9 grid gap-4 md:grid-cols-3">
            {ABOUT_POINTS.map((point, index) => (
              <li key={point.title} className="paper-card p-6">
                <span className="font-display text-sm font-bold text-gold-deep">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{point.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{point.body}</p>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section id="guide" aria-labelledby="guide-title" className="scroll-mt-20 py-12 md:py-16">
        <PageContainer>
          <SectionHeading
            eyebrow="이용 안내"
            title={<span id="guide-title">세 걸음이면 충분해요</span>}
          />
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {GUIDE_STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl bg-secondary/60 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display text-base font-bold text-gold">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <FoxSays className="mx-auto mt-8 max-w-xl">
            커플 궁합과 재회 사주는 아직 책을 엮는 중이에요. 준비가 끝나면 가장 먼저 알려 드릴게요.
          </FoxSays>
        </PageContainer>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 py-12 md:py-16">
        <PageContainer width="reading">
          <SectionHeading eyebrow="FAQ" title={<span id="faq-title">자주 묻는 질문</span>} />
          <Accordion type="single" collapsible className="paper-card mt-9 px-5 sm:px-7">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`faq-${index}`}
                className="border-border last:border-b-0"
              >
                <AccordionTrigger className="gap-4 py-5 text-base font-semibold text-ink hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </PageContainer>
      </section>

      <section id="privacy" aria-labelledby="privacy-title" className="scroll-mt-20 py-12 md:py-16">
        <PageContainer width="reading">
          <SectionHeading
            eyebrow="개인정보 처리 안내"
            title={<span id="privacy-title">소중한 정보, 조심히 다룰게요</span>}
          />
          <ul className="paper-card mt-9 flex flex-col gap-3.5 p-6 sm:p-8">
            {PRIVACY_POINTS.map((point) => (
              <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-[0.9375rem] leading-relaxed text-foreground">
                <span aria-hidden="true" className="mt-2.5 size-1.5 rounded-full bg-gold" />
                {point}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="pt-10 md:pt-14">
        <PageContainer width="reading" className="text-center">
          <Divider />
          <Fox pose="greeting" className="mx-auto mt-8 w-40" />
          <h2 className="mt-5 text-2xl font-bold text-ink sm:text-3xl">{BRAND.concept}</h2>
          <p className="mt-3 text-[0.9375rem] text-muted-foreground sm:text-base">
            지금, 당신의 첫 장을 펼쳐 보세요.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-7 w-full max-w-xs">
            <Link to="/saju/input">
              나의 사주 알아보기
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </PageContainer>
      </section>
    </>
  );
}
