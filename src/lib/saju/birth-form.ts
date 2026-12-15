// Pure rules for the birth-info form. No React, so they can be tested and reused by a server later.
import type { BirthErrors, BirthHourOption, BirthInfo } from "@/types/saju";

export const EMPTY_BIRTH_INFO: BirthInfo = {
  name: "",
  gender: "",
  year: "",
  month: "",
  day: "",
  calendar: "solar",
  isLeapMonth: false,
  birthHour: "",
  birthHourUnknown: false,
  region: "",
};

export const MIN_BIRTH_YEAR = 1930;
export const NAME_MAX_LENGTH = 12;

export const BIRTH_HOURS: BirthHourOption[] = [
  { id: "ja", label: "자시", hanja: "子", range: "23:30 ~ 01:29" },
  { id: "chuk", label: "축시", hanja: "丑", range: "01:30 ~ 03:29" },
  { id: "in", label: "인시", hanja: "寅", range: "03:30 ~ 05:29" },
  { id: "myo", label: "묘시", hanja: "卯", range: "05:30 ~ 07:29" },
  { id: "jin", label: "진시", hanja: "辰", range: "07:30 ~ 09:29" },
  { id: "sa", label: "사시", hanja: "巳", range: "09:30 ~ 11:29" },
  { id: "o", label: "오시", hanja: "午", range: "11:30 ~ 13:29" },
  { id: "mi", label: "미시", hanja: "未", range: "13:30 ~ 15:29" },
  { id: "sin", label: "신시", hanja: "申", range: "15:30 ~ 17:29" },
  { id: "yu", label: "유시", hanja: "酉", range: "17:30 ~ 19:29" },
  { id: "sul", label: "술시", hanja: "戌", range: "19:30 ~ 21:29" },
  { id: "hae", label: "해시", hanja: "亥", range: "21:30 ~ 23:29" },
];

export const REGIONS = [
  "서울",
  "부산",
  "대구",
  "인천",
  "광주",
  "대전",
  "울산",
  "세종",
  "경기",
  "강원",
  "충북",
  "충남",
  "전북",
  "전남",
  "경북",
  "경남",
  "제주",
  "해외",
  "잘 모르겠어요",
] as const;

export const STEP_COUNT = 4;

/** Days in a month. Lunar months never exceed 30 days. */
export function daysInMonth(year: number, month: number, calendar: BirthInfo["calendar"]): number {
  if (calendar === "lunar") return 30;
  return new Date(year, month, 0).getDate();
}

function validateBirthDate(info: BirthInfo, today: Date): string | undefined {
  if (!info.year || !info.month || !info.day) return "태어난 연도, 월, 일을 모두 골라 주세요.";
  const year = Number(info.year);
  const month = Number(info.month);
  const day = Number(info.day);
  if (!Number.isInteger(year) || year < MIN_BIRTH_YEAR || year > today.getFullYear()) {
    return "태어난 연도를 다시 확인해 주세요.";
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) return "태어난 월을 다시 확인해 주세요.";
  if (!Number.isInteger(day) || day < 1 || day > daysInMonth(year, month, info.calendar)) {
    return "해당 월에 없는 날짜예요. 날짜를 다시 골라 주세요.";
  }
  if (info.calendar === "solar" && new Date(year, month - 1, day) > today) {
    return "아직 오지 않은 날짜예요. 생년월일을 다시 확인해 주세요.";
  }
  return undefined;
}

/** Errors for one step (0-based). An empty object means the step may be left. */
export function validateStep(step: number, info: BirthInfo, today: Date = new Date()): BirthErrors {
  const errors: BirthErrors = {};
  if (step === 0) {
    const name = info.name.trim();
    if (!name) errors.name = "이름이나 별명을 알려 주세요.";
    else if (name.length > NAME_MAX_LENGTH) {
      errors.name = `이름은 ${NAME_MAX_LENGTH}자 이내로 적어 주세요.`;
    }
    if (!info.gender) errors.gender = "성별을 골라 주세요.";
  }
  if (step === 1) {
    const message = validateBirthDate(info, today);
    if (message) errors.birthDate = message;
  }
  if (step === 2 && !info.birthHourUnknown && !info.birthHour) {
    errors.birthHour = "태어난 시간을 고르거나, 모르면 '시간을 몰라요'를 선택해 주세요.";
  }
  if (step === 3 && !info.region) errors.region = "태어난 지역을 골라 주세요.";
  return errors;
}

/** Index of the first step that still has errors, or -1 when the whole form is complete. */
export function firstIncompleteStep(info: BirthInfo, today: Date = new Date()): number {
  for (let step = 0; step < STEP_COUNT; step += 1) {
    if (Object.keys(validateStep(step, info, today)).length > 0) return step;
  }
  return -1;
}

export function isBirthInfoComplete(info: BirthInfo, today: Date = new Date()): boolean {
  return firstIncompleteStep(info, today) === -1;
}

/** Leap month only exists on the lunar calendar; clear it when switching to solar. */
export function normalizeBirthInfo(info: BirthInfo): BirthInfo {
  return {
    ...info,
    isLeapMonth: info.calendar === "lunar" ? info.isLeapMonth : false,
    birthHour: info.birthHourUnknown ? "" : info.birthHour,
  };
}

export function formatBirthDate(info: BirthInfo): string {
  if (!info.year || !info.month || !info.day) return "-";
  const calendar = info.calendar === "lunar" ? (info.isLeapMonth ? "음력 윤달" : "음력") : "양력";
  return `${info.year}년 ${info.month}월 ${info.day}일 (${calendar})`;
}

export function formatBirthHour(info: BirthInfo): string {
  if (info.birthHourUnknown) return "시간 모름";
  const option = BIRTH_HOURS.find((hour) => hour.id === info.birthHour);
  return option ? `${option.label} (${option.range})` : "-";
}

export function formatGender(info: BirthInfo): string {
  if (info.gender === "female") return "여성";
  if (info.gender === "male") return "남성";
  return "-";
}
