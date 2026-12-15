// Domain types shared by forms, sample content and the future analysis engine.

export type Gender = "female" | "male";
export type CalendarType = "solar" | "lunar";

/** What the visitor types into /saju/input. Strings so half-filled forms stay representable. */
export interface BirthInfo {
  name: string;
  gender: Gender | "";
  year: string;
  month: string;
  day: string;
  calendar: CalendarType;
  isLeapMonth: boolean;
  /** Id of a BirthHourOption; empty when not chosen. */
  birthHour: string;
  birthHourUnknown: boolean;
  region: string;
}

export interface BirthHourOption {
  id: string;
  label: string;
  hanja: string;
  range: string;
}

export type BirthField = "name" | "gender" | "birthDate" | "birthHour" | "region";
export type BirthErrors = Partial<Record<BirthField, string>>;

export type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";

export interface ElementShare {
  key: ElementKey;
  label: string;
  hanja: string;
  /** 0-100 */
  percent: number;
}

export interface Pillar {
  title: string;
  stem: string;
  branch: string;
  reading: string;
}

/** Free preview payload. `isSample` stays true until a real engine fills it. */
export interface SajuPreview {
  isSample: boolean;
  dayMaster: { name: string; hanja: string; summary: string };
  pillars: Pillar[];
  elements: ElementShare[];
  personality: string[];
  traits: string[];
}

export interface ReportSection {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  foxNote: string;
  paragraphs: string[];
  highlights?: string[];
}

export interface DailyCategory {
  id: "love" | "money" | "work" | "people";
  label: string;
  score: number;
  headline: string;
  body: string;
}

export interface DailyFortune {
  isSample: boolean;
  overallHeadline: string;
  overallBody: string;
  keyword: string;
  luckyColor: string;
  luckyTime: string;
  categories: DailyCategory[];
}

export type ProductId = "saju" | "compatibility" | "reunion" | "daily";

export interface Product {
  id: ProductId;
  title: string;
  tagline: string;
  description: string;
  priceLabel: string;
  to: "/saju/input" | "/compatibility" | "/reunion" | "/daily";
}
