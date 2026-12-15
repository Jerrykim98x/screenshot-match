// The single place pages ask for analysis content. Today it returns design samples;
// later, replace the bodies with calls to server functions (saju engine, AI, database).
// UI components must not compute saju, call AI or take payments themselves.
import { SAMPLE_DAILY } from "@/data/sample-daily";
import { SAMPLE_PREVIEW } from "@/data/sample-preview";
import { SAMPLE_REPORT_SECTIONS } from "@/data/sample-report";
import type { BirthInfo, DailyFortune, ReportSection, SajuPreview } from "@/types/saju";

export const FULL_REPORT_PRICE_WON = 990;

export function formatWon(amount: number): string {
  return `${amount.toLocaleString("ko-KR")}원`;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getSajuPreview(_info: BirthInfo): SajuPreview {
  return SAMPLE_PREVIEW;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getSajuReport(_info: BirthInfo): ReportSection[] {
  return SAMPLE_REPORT_SECTIONS;
}

export function getDailyFortune(): DailyFortune {
  return SAMPLE_DAILY;
}
