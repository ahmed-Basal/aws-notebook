"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { QuizQuestion } from "@/types/notebook";

interface QuickQuizSectionProps {
  chapterId: string;
  questions: QuizQuestion[];
  savedAnswers?: Record<number, number>;
  onUpdateAnswers?: (chapterId: string, answers: Record<number, number>) => void;
}

export default function QuickQuizSection({
  chapterId,
  questions,
  savedAnswers,
  onUpdateAnswers,
}: QuickQuizSectionProps) {
  const [selected, setSelected] = useState<Record<number, number>>(
    savedAnswers ?? {}
  );

  useEffect(() => {
    setSelected(savedAnswers ?? {});
  }, [chapterId, savedAnswers]);

  const handleChoose = (qIdx: number, optIdx: number) => {
    if (selected[qIdx] !== undefined) return;
    const next = { ...selected, [qIdx]: optIdx };
    setSelected(next);
    onUpdateAnswers?.(chapterId, next);
  };

  const handleReset = () => {
    setSelected({});
    onUpdateAnswers?.(chapterId, {});
  };

  const answeredCount = Object.keys(selected).length;
  const correctCount = questions.reduce(
    (acc, q, idx) => (selected[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-sm">
              <ClipboardCheck className="w-4 h-4 text-[var(--ink-green)]" />
            </span>
            اختبر فهمك سريعاً (ستايل امتحان AWS CLF-C02)
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            اختار الإجابة الصح لكل سيناريو وهتظهرلك النتيجة والشرح فوراً
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full border ${
              answeredCount === questions.length && correctCount === questions.length
                ? "bg-emerald-500/15 text-[var(--ink-green)] border-emerald-500/40"
                : "notebook-card text-[var(--ink-secondary)]"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            النتيجة: {correctCount} / {questions.length}
          </span>

          {answeredCount > 0 && (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl notebook-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              إعادة
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3.5">
        {questions.map((q, qIdx) => {
          const picked = selected[qIdx];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={qIdx}
              className="notebook-card rounded-2xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-blue-500/12 text-[var(--ink-blue)]">
                  سؤال اختيار من متعدد #{qIdx + 1}
                </span>
                {q.tag && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-[var(--ink-amber)]">
                    {q.tag}
                  </span>
                )}
              </div>

              <p className="text-sm sm:text-[15px] font-bold leading-7 text-[var(--ink-primary)]">
                {q.question}
              </p>

              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const isThisCorrect = optIdx === q.correctIndex;
                  const isThisPicked = picked === optIdx;

                  let styleClass =
                    "border-[var(--paper-surface-border)] bg-slate-500/[0.03] hover:border-blue-400 hover:bg-blue-500/5 text-[var(--ink-primary)]";

                  if (isAnswered) {
                    if (isThisCorrect) {
                      styleClass =
                        "border-emerald-500 bg-emerald-500/15 text-[var(--ink-primary)] font-bold";
                    } else if (isThisPicked) {
                      styleClass =
                        "border-rose-500 bg-rose-500/15 text-[var(--ink-primary)]";
                    } else {
                      styleClass =
                        "border-[var(--paper-surface-border)] opacity-60 text-[var(--ink-muted)]";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleChoose(qIdx, optIdx)}
                      disabled={isAnswered}
                      className={`w-full text-right px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm leading-6 flex items-center justify-between gap-2 transition ${
                        isAnswered ? "cursor-default" : "cursor-pointer"
                      } ${styleClass}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-500/15 text-[11px] font-extrabold mt-0.5">
                          {["أ", "ب", "ج", "د"][optIdx]}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[var(--ink-green)] shrink-0" />
                      )}
                      {isAnswered && isThisPicked && !isThisCorrect && (
                        <XCircle className="w-4 h-4 text-[var(--ink-red)] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-xl p-3.5 text-xs sm:text-sm leading-7 border ${
                    isCorrect
                      ? "bg-emerald-500/10 border-emerald-500/35 text-[var(--ink-primary)]"
                      : "bg-rose-500/10 border-rose-500/35 text-[var(--ink-primary)]"
                  }`}
                >
                  <strong
                    className={
                      isCorrect
                        ? "text-[var(--ink-green)]"
                        : "text-[var(--ink-red)]"
                    }
                  >
                    {isCorrect ? "✅ إجابة ممتازة! " : "❌ مش دي الصح — "}
                  </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
