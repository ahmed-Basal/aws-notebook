"use client";

import React from "react";
import {
  ArrowLeft,
  BookOpen,
  BookOpenCheck,
  Compass,
  Target,
} from "lucide-react";
import type { ChapterPage } from "@/types/notebook";

interface NotebookCoverProps {
  chapters: ChapterPage[];
  darkMode: boolean;
  totalQuizCorrect: number;
  totalQuizQuestions: number;
  onSelectPage: (pageIndex: number) => void;
}

export default function NotebookCover({
  chapters,
  darkMode,
  totalQuizCorrect,
  totalQuizQuestions,
  onSelectPage,
}: NotebookCoverProps) {
  const strokeInk = darkMode ? "#cbd5e1" : "#1e293b";
  const totalGlossary = chapters.reduce((acc, c) => acc + c.glossary.length, 0);
  const totalDiagrams = chapters.reduce(
    (acc, c) => acc + 1 + (c.extraDiagram ? 1 : 0),
    0
  );
  const totalInterview = chapters.reduce(
    (acc, c) => acc + c.interviewQuestions.length,
    0
  );

  return (
    <div className="space-y-8 py-2">
      {/* Cover Badge & Hand-drawn Title */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full sketch-pill bg-amber-400/20 text-xs font-bold text-[var(--ink-primary)]">
          <span>☁️</span>
          <span>كشكول المذاكرة التفاعلي • GoodNotes + Excalidraw</span>
        </div>

        <div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--ink-primary)]">
            ملخص{" "}
            <span className="text-[var(--ink-amber)] ltr font-hand-en">
              AWS
            </span>{" "}
            &amp;{" "}
            <span className="text-[var(--ink-blue)] ltr font-hand-en">
              Cloud Foundations
            </span>
          </h1>
          <svg
            className="mx-auto mt-2 max-w-full"
            width="280"
            height="14"
            viewBox="0 0 280 14"
            fill="none"
          >
            <path
              d="M5 10 C 60 2, 115 13, 175 6 C 215 2, 250 11, 275 5"
              stroke={darkMode ? "#fbbf24" : "#d97706"}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="max-w-2xl mx-auto text-sm sm:text-base leading-8 text-[var(--ink-secondary)]">
          كل الـ <strong>23 ورقة</strong> بتوعك متجمعين ومترتبين حسب المفهوم والـ{" "}
          <span className="ltr font-bold">Context</span> في{" "}
          <span className="hl-yellow font-bold">8 فصول متكاملة</span> بنفس كلامك
          من الورق — ومعاهم <span className="hl-mint font-bold">معنى كل مصطلح</span>،
          خرائط ذهنية تفاعلية، مقارنات عملية، واختبارات{" "}
          <span className="hl-rose font-bold ltr">MCQ &amp; Interview</span>!
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onSelectPage(1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            افتح الكشكول (صفحة 1: يعني إيه Cloud؟)
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            icon: <BookOpen className="w-4 h-4 text-blue-500" />,
            num: `${chapters.length} فصول`,
            label: "من الـ 23 ورقة كاملة",
          },
          {
            icon: <BookOpenCheck className="w-4 h-4 text-purple-500" />,
            num: `${totalGlossary} مصطلح`,
            label: "الكلمة ومعناها ومثالها",
          },
          {
            icon: <Compass className="w-4 h-4 text-emerald-500" />,
            num: `${totalDiagrams} خرائط SVG`,
            label: "تفاعلية بستايل Excalidraw",
          },
          {
            icon: <Target className="w-4 h-4 text-rose-500" />,
            num: `${totalQuizQuestions + totalInterview} سؤال`,
            label: `MCQ (${totalQuizCorrect}/${totalQuizQuestions}) + Interview`,
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="notebook-card rounded-2xl p-3.5 text-center space-y-1"
          >
            <div className="inline-flex p-2 rounded-xl bg-slate-500/10">
              {stat.icon}
            </div>
            <div className="font-heading text-lg font-extrabold text-[var(--ink-primary)]">
              {stat.num}
            </div>
            <div className="text-xs text-[var(--ink-muted)]">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Big-Picture Clickable Roadmap SVG (2 rows x 3 chapters snake flow) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[var(--ink-primary)]">
            🗺️ خريطة الكشكول الكاملة (اضغط على أي فصل تدخل صفحته فوراً)
          </h2>
          <span className="text-xs text-[var(--ink-muted)]">
            مسار الفهم خطوة بخطوة
          </span>
        </div>

        <div
          className="sketch-box p-4 overflow-x-auto"
          style={{
            backgroundColor: darkMode ? "#0f141e" : "#ffffff",
            backgroundImage: `linear-gradient(to right, ${
              darkMode ? "#1c2434" : "#f1f5f9"
            } 1px, transparent 1px), linear-gradient(to bottom, ${
              darkMode ? "#1c2434" : "#f1f5f9"
            } 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        >
          <svg
            viewBox="0 0 820 265"
            className="w-full min-w-[540px] h-auto select-none"
          >
            {/* Snake flow line: Row 1 (Right -> Left: 1 -> 2 -> 3 -> 4) then down to Row 2 (Left -> Right: 5 -> 6 -> 7 -> 8) */}
            <path
              d="M 700 64 L 120 64 Q 55 64, 55 132 Q 55 200, 120 200 L 700 200"
              fill="none"
              stroke={strokeInk}
              strokeWidth="2.4"
              strokeDasharray="7 6"
              opacity="0.55"
            />

            {chapters.map((ch, idx) => {
              const isRow1 = idx < 4;
              const xPositionsRow1 = [695, 505, 315, 125];
              const xPositionsRow2 = [125, 315, 505, 695];
              const cx = isRow1 ? xPositionsRow1[idx] : xPositionsRow2[idx - 4];
              const cy = isRow1 ? 64 : 200;
              const w = 165;
              const h = 80;

              return (
                <g
                  key={ch.id}
                  onClick={() => onSelectPage(ch.pageNumber)}
                  className="cursor-pointer group"
                >
                  <rect
                    x={cx - w / 2 + 4}
                    y={cy - h / 2 + 4}
                    width={w}
                    height={h}
                    rx={14}
                    fill={
                      darkMode ? "rgba(0,0,0,0.5)" : "rgba(30,41,59,0.14)"
                    }
                  />
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2}
                    width={w}
                    height={h}
                    rx={14}
                    fill={darkMode ? "#171f2e" : "#fffdf8"}
                    stroke={ch.tabColor}
                    strokeWidth="2.6"
                  />
                  {/* Colored header ribbon */}
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2}
                    width={w}
                    height={25}
                    rx={12}
                    fill={ch.tabColor}
                  />
                  <rect
                    x={cx - w / 2}
                    y={cy - h / 2 + 12}
                    width={w}
                    height={13}
                    fill={ch.tabColor}
                  />
                  <text
                    x={cx}
                    y={cy - h / 2 + 16.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="12"
                    fontWeight="800"
                  >
                    {ch.tabLabel}
                  </text>
                  <text
                    x={cx}
                    y={cy + 9}
                    textAnchor="middle"
                    fill={darkMode ? "#e2e8f0" : "#1e293b"}
                    fontSize="11"
                    fontWeight="700"
                  >
                    {ch.sheetRef}
                  </text>
                  <text
                    x={cx}
                    y={cy + 28}
                    textAnchor="middle"
                    fill={darkMode ? "#94a3b8" : "#64748b"}
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    اضغط للفتح ←
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Expandable future-proof note */}
      <div className="sticky-note rounded-2xl p-4 text-xs sm:text-sm leading-7 text-[var(--ink-primary)]">
        <strong>📝 جاهز لباقي ورق AWS بتاعك:</strong> الكشكول مصمم بفصول منفصلة
        ومرتبة حسب المفهوم — أول ما تبعتلي باقي ورق الكورس (زي EC2 و S3 و IAM و
        VPC) هنضيف فصل 9 و 10 و 11 بفواصلهم الملونة على الجنب في ثواني! وتقدر تقلّب
        الصفحات بالأسهم على الكيبورد (⬅️ ➡️) أو من الفواصل الملونة على الجنب.
      </div>
    </div>
  );
}
