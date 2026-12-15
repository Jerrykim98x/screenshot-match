import type { Product } from "@/types/saju";

export const BRAND = {
  name: "달빛서재",
  englishName: "Moonlit Library",
  concept: "태어난 순간부터 시작된 당신만의 이야기.",
  slogan: "당신의 운명에는 어떤 이야기가 담겨 있을까요?",
} as const;

export const NAV_ITEMS = [
  { label: "나의 사주", to: "/saju/input" },
  { label: "궁합", to: "/compatibility" },
  { label: "재회", to: "/reunion" },
  { label: "오늘의 운세", to: "/daily" },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "saju",
    title: "나의 사주 분석",
    tagline: "나라는 사람의 이야기",
    description: "성격과 기질, 사랑, 재물, 인생의 흐름까지 열세 장의 이야기로 풀어 드려요. 전체 분석 990원.",
    priceLabel: "미리보기 무료",
    to: "/saju/input",
  },
  {
    id: "compatibility",
    title: "커플 궁합",
    tagline: "우리는 어떤 인연일까요",
    description: "두 사람의 기질이 어떻게 만나고, 어디에서 서로를 채워 주는지 살펴봐요.",
    priceLabel: "준비 중",
    to: "/compatibility",
  },
  {
    id: "reunion",
    title: "재회 사주",
    tagline: "아직 읽지 못한 이야기",
    description: "지나간 관계의 결과 갈등의 패턴을 차분히 돌아보는 시간을 드려요.",
    priceLabel: "준비 중",
    to: "/reunion",
  },
  {
    id: "daily",
    title: "오늘의 운세",
    tagline: "오늘 하루의 작은 길잡이",
    description: "연애, 재물, 일, 인간관계. 오늘의 흐름을 가볍게 읽어 보세요.",
    priceLabel: "무료",
    to: "/daily",
  },
];

export const ABOUT_POINTS = [
  {
    title: "전통 명리학의 깊이",
    body: "오랜 세월 이어져 온 명리학의 틀을 바탕으로, 태어난 순간의 기운을 차근차근 읽어요.",
  },
  {
    title: "누구나 읽기 쉬운 이야기",
    body: "어려운 한자와 용어 대신, 편지를 읽듯 편안한 문장으로 풀어 드려요.",
  },
  {
    title: "나를 이해하는 시간",
    body: "정해진 운명을 말하기보다, 나를 더 잘 이해하고 선택하는 데 도움이 되는 이야기를 담아요.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "사주를 전혀 몰라도 괜찮을까요?",
    answer:
      "네, 괜찮아요. 달빛서재는 사주를 처음 접하는 분도 편하게 읽을 수 있도록 어려운 용어를 풀어서 설명해 드려요.",
  },
  {
    question: "태어난 시간을 모르면 어떻게 하나요?",
    answer:
      "입력 화면에서 '시간을 몰라요'를 선택하시면 돼요. 태어난 시간 없이도 볼 수 있는 내용을 중심으로 안내해 드려요.",
  },
  {
    question: "음력 생일만 알고 있어요.",
    answer: "음력을 선택하고 생일을 입력해 주세요. 윤달에 태어나셨다면 윤달 여부도 함께 선택할 수 있어요.",
  },
  {
    question: "무료 미리보기와 전체 분석은 무엇이 다른가요?",
    answer:
      "무료 미리보기에서는 기본 정보와 간단한 성격 이야기를 볼 수 있어요. 전체 분석은 사랑, 재물, 직업, 인생의 흐름 등 열세 가지 주제를 담은 리포트예요.",
  },
  {
    question: "지금 바로 결제하고 볼 수 있나요?",
    answer:
      "지금은 서비스 출시를 준비하는 단계라 결제 기능이 열려 있지 않아요. 화면에 보이는 분석 내용은 모두 디자인 미리보기용 예시예요.",
  },
  {
    question: "사주 결과는 꼭 그대로 이루어지나요?",
    answer:
      "사주는 미래를 확정하는 예언이 아니에요. 타고난 기질과 흐름을 이해하고, 스스로 더 좋은 선택을 하도록 돕는 참고 이야기로 읽어 주세요.",
  },
];

export const GUIDE_STEPS = [
  { title: "정보 입력", body: "이름, 생년월일, 태어난 시간과 지역을 차례로 알려 주세요." },
  { title: "무료 미리보기", body: "기본 정보와 간단한 성격 이야기를 먼저 만나 보세요." },
  { title: "전체 분석", body: "마음에 드셨다면 열세 장의 전체 리포트로 이어서 읽을 수 있어요." },
];

export const PRIVACY_POINTS = [
  "입력하신 정보는 사주 분석 화면을 보여 드리는 데에만 사용해요.",
  "현재는 입력한 정보가 서버로 전송되거나 저장되지 않고, 사용 중인 브라우저 탭에만 잠시 머물러요.",
  "탭을 닫으면 입력한 정보는 사라져요.",
  "정식 서비스가 시작되면 개인정보 처리방침을 이곳에 자세히 안내해 드릴게요.",
];
