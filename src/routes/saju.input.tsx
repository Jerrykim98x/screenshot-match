import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Fox } from "@/components/brand/Fox";
import { FoxSays } from "@/components/brand/FoxSays";
import { BackButton } from "@/components/layout/BackButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { BirthSummary } from "@/components/saju/BirthSummary";
import { CheckRow, Field, OptionGroup, SelectField } from "@/components/saju/FormControls";
import { StepProgress } from "@/components/saju/StepProgress";
import { Button } from "@/components/ui/button";
import {
  BIRTH_HOURS,
  MIN_BIRTH_YEAR,
  NAME_MAX_LENGTH,
  REGIONS,
  STEP_COUNT,
  daysInMonth,
  firstIncompleteStep,
  validateStep,
} from "@/lib/saju/birth-form";
import { useBirthInfo } from "@/lib/saju/birth-store";
import type { BirthErrors, CalendarType, Gender } from "@/types/saju";

const TITLE = "사주 정보 입력 | 달빛서재";
const DESCRIPTION = "이름과 생년월일, 태어난 시간을 차례로 알려 주세요. 여우 서재지기가 당신의 책을 찾아 드려요.";

const STEP_LABELS = ["이름과 성별", "생년월일", "태어난 시간", "출생 지역"] as const;
const STEP_INTROS = [
  "어서 오세요, 달빛서재예요. 먼저 뭐라고 불러 드리면 될까요?",
  "태어난 날을 알려 주세요. 음력 생일만 알고 계셔도 괜찮아요.",
  "태어난 시간을 알면 이야기가 더 자세해져요. 모르셔도 걱정 마세요.",
  "마지막이에요. 태어난 지역을 고르고, 적어 주신 내용을 확인해 주세요.",
] as const;

const GENDER_OPTIONS: readonly { value: Gender; label: string }[] = [
  { value: "female", label: "여성" },
  { value: "male", label: "남성" },
];
const CALENDAR_OPTIONS: readonly { value: CalendarType; label: string; sub: string }[] = [
  { value: "solar", label: "양력", sub: "보통 쓰는 달력" },
  { value: "lunar", label: "음력", sub: "음력 생일" },
];
const LOADING_MS = 1600;

export const Route = createFileRoute("/saju/input")({
  validateSearch: (search: Record<string, unknown>): { step?: number } => {
    const step = Number(search["step"]);
    return Number.isInteger(step) && step >= 1 && step <= STEP_COUNT ? { step } : {};
  },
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
  component: SajuInputPage,
});

function SajuInputPage() {
  const { info, ready, update } = useBirthInfo();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [errors, setErrors] = useState<BirthErrors>({});
  const [loading, setLoading] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // A step can only be opened once the steps before it are filled in.
  const requested = (search.step ?? 1) - 1;
  const firstOpen = firstIncompleteStep(info);
  const step = ready && firstOpen !== -1 ? Math.min(requested, firstOpen) : requested;
  const isLast = step === STEP_COUNT - 1;

  useEffect(() => {
    setErrors({});
  }, [step]);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => void navigate({ to: "/saju/preview" }), LOADING_MS);
    return () => window.clearTimeout(timer);
  }, [loading, navigate]);

  const goToStep = (next: number) => {
    void navigate({ to: ".", search: { step: next + 1 } });
    window.scrollTo({ top: 0, behavior: "instant" });
    headingRef.current?.focus({ preventScroll: true });
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, info);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    if (isLast) {
      window.scrollTo({ top: 0, behavior: "instant" });
      setLoading(true);
    } else goToStep(step + 1);
  };

  const year = Number(info.year);
  const month = Number(info.month);
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: currentYear - MIN_BIRTH_YEAR + 1 }, (_, index) => {
    const value = String(currentYear - index);
    return { value, label: `${value}년` };
  });
  const monthOptions = Array.from({ length: 12 }, (_, index) => ({
    value: String(index + 1),
    label: `${index + 1}월`,
  }));
  const dayCount = year && month ? daysInMonth(year, month, info.calendar) : 31;
  const dayOptions = Array.from({ length: dayCount }, (_, index) => ({
    value: String(index + 1),
    label: `${index + 1}일`,
  }));

  if (loading) {
    return (
      <PageContainer width="narrow" className="flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
        <Fox pose="reading" decorative className="float-soft w-52" />
        <p role="status" className="mt-8 font-display text-xl font-bold text-ink">
          여우 서재지기가 책장을 넘기고 있어요…
        </p>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">
          잠시 후 미리보기 화면으로 안내해 드릴게요.
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer width="narrow" className="pb-6 pt-4">
      <BackButton />
      <h1 className="sr-only">사주 정보 입력</h1>

      <div className="mt-3">
        <StepProgress current={step + 1} total={STEP_COUNT} labels={STEP_LABELS} />
      </div>

      <FoxSays className="mt-6">{STEP_INTROS[step]}</FoxSays>

      <form
        noValidate
        data-ready={ready}
        className="paper-card mt-5 p-5 sm:p-7"
        onSubmit={(event) => {
          event.preventDefault();
          handleNext();
        }}
      >
        <h2 ref={headingRef} tabIndex={-1} className="text-xl font-bold text-ink outline-hidden">
          {STEP_LABELS[step]}
        </h2>

        <div className="mt-5 flex flex-col gap-7">
          {step === 0 ? (
            <>
              <Field
                label="이름 또는 별명"
                hint="리포트에서 불러 드릴 이름이에요. 별명도 좋아요."
                htmlFor="birth-name"
                error={errors.name}
              >
                <input
                  id="birth-name"
                  type="text"
                  autoComplete="nickname"
                  maxLength={NAME_MAX_LENGTH}
                  placeholder="예: 달이"
                  value={info.name}
                  onChange={(event) => update({ name: event.target.value })}
                  aria-invalid={errors.name ? true : undefined}
                  className="h-14 w-full rounded-2xl border border-input bg-ivory px-4 text-base outline-hidden transition-colors placeholder:text-muted-foreground/70 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Field>
              <Field label="성별" hint="대운의 흐름을 읽는 데 필요해요." error={errors.gender}>
                <OptionGroup
                  label="성별"
                  value={info.gender}
                  options={GENDER_OPTIONS}
                  onChange={(gender) => update({ gender })}
                />
              </Field>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <Field label="달력 종류" hint="주민등록상 생일은 보통 양력이에요.">
                <OptionGroup
                  label="달력 종류"
                  value={info.calendar}
                  options={CALENDAR_OPTIONS}
                  onChange={(calendar) => update({ calendar })}
                />
              </Field>
              <Field label="생년월일" error={errors.birthDate}>
                <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-2">
                  <SelectField
                    label="태어난 연도"
                    placeholder="연도"
                    options={yearOptions}
                    value={info.year}
                    onChange={(event) => update({ year: event.target.value })}
                  />
                  <SelectField
                    label="태어난 월"
                    placeholder="월"
                    options={monthOptions}
                    value={info.month}
                    onChange={(event) => update({ month: event.target.value })}
                  />
                  <SelectField
                    label="태어난 일"
                    placeholder="일"
                    options={dayOptions}
                    value={info.day}
                    onChange={(event) => update({ day: event.target.value })}
                  />
                </div>
              </Field>
              {info.calendar === "lunar" ? (
                <CheckRow
                  checked={info.isLeapMonth}
                  onChange={(isLeapMonth) => update({ isLeapMonth })}
                  label="윤달에 태어났어요"
                  description="잘 모르겠다면 선택하지 않아도 돼요."
                />
              ) : null}
            </>
          ) : null}

          {step === 2 ? (
            <>
              <CheckRow
                checked={info.birthHourUnknown}
                onChange={(birthHourUnknown) => update({ birthHourUnknown })}
                label="태어난 시간을 몰라요"
                description="시간 없이 볼 수 있는 내용으로 안내해 드려요."
              />
              <Field
                label="태어난 시간"
                hint="시계 시간이 포함된 구간을 골라 주세요."
                error={errors.birthHour}
              >
                <OptionGroup
                  label="태어난 시간"
                  value={info.birthHour}
                  disabled={info.birthHourUnknown}
                  columns="grid-cols-2 sm:grid-cols-3"
                  options={BIRTH_HOURS.map((hour) => ({
                    value: hour.id,
                    label: `${hour.label} ${hour.hanja}`,
                    sub: hour.range,
                  }))}
                  onChange={(birthHour) => update({ birthHour })}
                />
              </Field>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <Field label="출생 지역" hint="태어난 곳과 가장 가까운 지역을 골라 주세요." error={errors.region}>
                <SelectField
                  label="출생 지역"
                  placeholder="지역 선택"
                  options={REGIONS.map((region) => ({ value: region, label: region }))}
                  value={info.region}
                  onChange={(event) => update({ region: event.target.value })}
                />
              </Field>
              <Field label="입력한 내용 확인">
                <BirthSummary info={info} />
              </Field>
            </>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-2.5 sm:flex-row">
          {step > 0 ? (
            <Button type="button" variant="soft" size="xl" className="w-full sm:w-auto sm:min-w-32" onClick={() => goToStep(step - 1)}>
              <ArrowLeft aria-hidden="true" />
              이전
            </Button>
          ) : null}
          <Button type="submit" variant="brand" size="xl" className="w-full sm:flex-1">
            {isLast ? "내 사주 확인하기" : "다음"}
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </form>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        입력한 정보는 이 브라우저 탭에만 잠시 보관되고, 서버로 전송되지 않아요.
      </p>
    </PageContainer>
  );
}
