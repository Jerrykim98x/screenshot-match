// Design sample only. Not calculated from any birth data.
import type { SajuPreview } from "@/types/saju";

export const SAMPLE_PREVIEW: SajuPreview = {
  isSample: true,
  dayMaster: {
    name: "을목",
    hanja: "乙木",
    summary: "바람에 흔들려도 꺾이지 않는 들꽃과 덩굴에 비유되는 기운이에요.",
  },
  pillars: [
    { title: "시주", stem: "丁", branch: "卯", reading: "정묘" },
    { title: "일주", stem: "乙", branch: "亥", reading: "을해" },
    { title: "월주", stem: "己", branch: "卯", reading: "기묘" },
    { title: "연주", stem: "乙", branch: "亥", reading: "을해" },
  ],
  elements: [
    { key: "wood", label: "목", hanja: "木", percent: 38 },
    { key: "fire", label: "화", hanja: "火", percent: 12 },
    { key: "earth", label: "토", hanja: "土", percent: 13 },
    { key: "metal", label: "금", hanja: "金", percent: 0 },
    { key: "water", label: "수", hanja: "水", percent: 37 },
  ],
  personality: [
    "부드럽게 주변에 스며들면서도, 마음속에는 쉽게 꺾이지 않는 고집 하나를 품고 있는 사람으로 그려져요.",
    "낯선 자리에서는 조용히 분위기를 살피다가, 마음이 놓이면 누구보다 다정한 말을 건네는 편이에요.",
  ],
  traits: ["섬세한 공감 능력", "유연한 적응력", "오래 가는 끈기", "풍부한 상상력"],
};

export const FULL_REPORT_TOPICS = [
  "나라는 사람의 본질",
  "타고난 성격과 기질",
  "나의 매력과 약점",
  "남들이 보는 나와 실제 나",
  "연애와 사랑",
  "결혼과 인연",
  "재물과 돈",
  "직업과 사회적 성공",
  "인간관계와 가족",
  "대운과 인생의 흐름",
  "2027년 운세",
  "종합 조언",
];
