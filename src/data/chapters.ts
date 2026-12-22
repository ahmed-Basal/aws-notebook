import type { ChapterPage } from "@/types/notebook";
import { chaptersPart1 } from "./chapters-part1";
import { chaptersPart2 } from "./chapters-part2";
import { chaptersPart3 } from "./chapters-part3";

/**
 * Modular chapter registry — ready to expand!
 * Just append future AWS chapters (EC2 deep-dive, S3, VPC, IAM, RDS...) here.
 */
export const CHAPTERS: ChapterPage[] = [
  ...chaptersPart1,
  ...chaptersPart2,
  ...chaptersPart3,
];
