// Design sample only. The same text is shown every day until the real engine exists.
import type { DailyFortune } from "@/types/saju";

export const SAMPLE_DAILY: DailyFortune = {
  isSample: true,
  overallHeadline: "서두르지 않을수록 좋은 것이 다가오는 하루",
  overallBody:
    "오늘은 큰 결정을 밀어붙이기보다, 미뤄 둔 작은 일들을 하나씩 정리하기 좋은 날로 그려져요. 마음이 조급해질 때는 따뜻한 차 한 잔으로 숨을 고르고, 눈앞의 한 가지에만 집중해 보세요.",
  keyword: "천천히, 그러나 꾸준히",
  luckyColor: "따뜻한 아이보리",
  luckyTime: "오후 3시 ~ 5시",
  categories: [
    {
      id: "love",
      label: "연애",
      score: 82,
      headline: "말보다 표정이 먼저 닿아요",
      body: "긴 설명보다 짧고 다정한 한마디가 더 깊이 전해지는 날이에요. 고마운 마음은 미루지 말고 오늘 표현해 보세요.",
    },
    {
      id: "money",
      label: "재물",
      score: 64,
      headline: "새는 곳을 살피기 좋은 날",
      body: "큰 지출보다는 자잘한 구독과 습관성 소비를 점검해 보세요. 작은 정리가 마음의 여유로 돌아와요.",
    },
    {
      id: "work",
      label: "일",
      score: 76,
      headline: "꼼꼼함이 신뢰가 돼요",
      body: "속도보다 완성도가 눈에 띄는 날이에요. 마무리 단계에서 한 번 더 확인하는 습관이 좋은 인상을 남겨요.",
    },
    {
      id: "people",
      label: "인간관계",
      score: 70,
      headline: "먼저 건네는 안부",
      body: "한동안 연락이 뜸했던 사람이 떠오른다면 가볍게 안부를 물어보세요. 부담 없는 한 줄이면 충분해요.",
    },
  ],
};
