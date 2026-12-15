import { describe, expect, it } from "vitest";

import {
  EMPTY_BIRTH_INFO,
  firstIncompleteStep,
  isBirthInfoComplete,
  normalizeBirthInfo,
  validateStep,
} from "@/lib/saju/birth-form";
import { FULL_REPORT_PRICE_WON, formatWon } from "@/lib/saju/saju-service";
import type { BirthInfo } from "@/types/saju";

const TODAY = new Date(2026, 11, 16);
const complete: BirthInfo = {
  ...EMPTY_BIRTH_INFO,
  name: "달이",
  gender: "female",
  year: "1995",
  month: "3",
  day: "14",
  birthHour: "myo",
  region: "서울",
};

describe("birth info form rules", () => {
  it("asks for the name and gender when they are missing", () => {
    const errors = validateStep(0, EMPTY_BIRTH_INFO, TODAY);
    expect(errors.name).toBeDefined();
    expect(errors.gender).toBeDefined();
  });

  it("asks for the full birth date when a part is missing", () => {
    expect(validateStep(1, { ...complete, day: "" }, TODAY).birthDate).toBeDefined();
  });

  it("rejects a day the month does not have", () => {
    expect(validateStep(1, { ...complete, month: "2", day: "30" }, TODAY).birthDate).toBeDefined();
  });

  it("rejects a birth date in the future", () => {
    expect(
      validateStep(1, { ...complete, year: "2026", month: "12", day: "31" }, TODAY).birthDate,
    ).toBeDefined();
  });

  it("needs a birth hour unless the visitor says they do not know it", () => {
    expect(validateStep(2, { ...complete, birthHour: "" }, TODAY).birthHour).toBeDefined();
    expect(
      validateStep(2, { ...complete, birthHour: "", birthHourUnknown: true }, TODAY),
    ).toEqual({});
  });

  it("asks for the birth region", () => {
    expect(validateStep(3, { ...complete, region: "" }, TODAY).region).toBeDefined();
  });

  it("accepts a complete form and points at the first unfinished step otherwise", () => {
    expect(isBirthInfoComplete(complete, TODAY)).toBe(true);
    expect(firstIncompleteStep({ ...complete, region: "" }, TODAY)).toBe(3);
    expect(firstIncompleteStep(EMPTY_BIRTH_INFO, TODAY)).toBe(0);
  });

  it("keeps the leap month only for lunar dates", () => {
    expect(normalizeBirthInfo({ ...complete, calendar: "solar", isLeapMonth: true }).isLeapMonth).toBe(
      false,
    );
    expect(normalizeBirthInfo({ ...complete, calendar: "lunar", isLeapMonth: true }).isLeapMonth).toBe(
      true,
    );
  });
});

describe("full report price", () => {
  it("is 990 won", () => {
    expect(FULL_REPORT_PRICE_WON).toBe(990);
    expect(formatWon(FULL_REPORT_PRICE_WON)).toBe("990원");
  });
});
