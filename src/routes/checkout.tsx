import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Fox } from "@/components/brand/Fox";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { FULL_REPORT_PRICE_WON, formatWon } from "@/lib/saju/saju-service";

const TITLE = "전체 분석 결제 | 달빛서재";
const DESCRIPTION = "달빛서재 전체 사주 분석 결제 안내. 결제 기능은 현재 준비 중이에요.";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const price = formatWon(FULL_REPORT_PRICE_WON);
  return (
    <PageContainer width="narrow" className="pb-6 pt-4">
      <BackButton />
      <h1 className="mt-4 text-[1.75rem] font-bold text-ink">전체 분석 결제</h1>

      <section aria-label="주문 내용" className="paper-card mt-5 p-5 sm:p-7">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="min-w-0">
            <p className="text-lg font-bold text-ink">나의 사주 전체 분석</p>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">열세 가지 주제를 담은 리포트</p>
          </div>
          <p className="font-display text-2xl font-bold text-ink">{price}</p>
        </div>
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-t border-border pt-4 text-base font-semibold text-ink">
          <span>결제 예정 금액</span>
          <span>{price}</span>
        </div>
      </section>

      <section aria-labelledby="checkout-soon" className="mt-4 rounded-[1.75rem] border border-dashed border-gold bg-gold-soft/60 p-6 text-center">
        <Fox pose="lantern" decorative className="mx-auto w-32" />
        <span className="mt-4 inline-flex rounded-full bg-ink px-3 py-1 text-xs font-semibold text-gold">준비 중</span>
        <h2 id="checkout-soon" className="mt-3 text-xl font-bold text-ink">
          결제 기능은 아직 준비 중이에요
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          지금은 실제로 결제되지 않아요. 대신 전체 리포트가 어떤 모습인지 예시 화면으로 먼저 둘러보실 수 있어요.
        </p>
        <Button asChild variant="brand" size="xl" className="mt-6 w-full">
          <Link to="/saju/report">
            예시 리포트 둘러보기
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </PageContainer>
  );
}
