import type { ChapterData } from "@/types/study";
import { chapter01 } from "./ch01";
import { chapter02 } from "./ch02";
import { chapter03 } from "./ch03";
import { chapter04 } from "./ch04";
import { chapter05 } from "./ch05";
import { chapter06 } from "./ch06";
import { chapter08 } from "./ch08";
import { chapter10 } from "./ch10";

export const ALL_CHAPTER_DATA: ChapterData[] = [
  chapter01,
  chapter02,
  chapter03,
  chapter04,
  chapter05,
  chapter06,
  chapter08,
  chapter10,
];

export const CHAPTER_DATA_MAP: Record<string, ChapterData> = {
  ch01: chapter01,
  ch02: chapter02,
  ch03: chapter03,
  ch04: chapter04,
  ch05: chapter05,
  ch06: chapter06,
  ch08: chapter08,
  ch10: chapter10,
};

export function getChapterData(slug: string): ChapterData | undefined {
  return CHAPTER_DATA_MAP[slug];
}
