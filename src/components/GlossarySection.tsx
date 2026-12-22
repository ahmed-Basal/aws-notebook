"use client";

import React from "react";
import { BookOpenCheck, Sparkles } from "lucide-react";
import type { GlossaryItem } from "@/types/notebook";

interface GlossarySectionProps {
  items: GlossaryItem[];
  accentColor: string;
}

export default function GlossarySection({
  items,
  accentColor,
}: GlossarySectionProps) {
  return (
    <section className="space-y-4 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-heading text-xl font-bold text-[var(--ink-purple)] flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5" />
            <span>المصطلح ومعناه (قاموس الفصل)</span>
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            كل كلمة إنجليزي ظهرت في ورقك هنا مترجمة ومشروحة بأبسط معنى عربي ومثال سريع عشان تثبت في دماغك
          </p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-500/12 text-[var(--ink-purple)]">
          {items.length} مصطلح أساسي
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="notebook-card rounded-2xl p-4 space-y-2.5 border-t-3 transition-all hover:shadow-sm"
            style={{ borderTopColor: accentColor }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="ltr font-hand-en text-base sm:text-lg font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-400/20 text-[var(--ink-primary)] border border-amber-500/30">
                  {item.term}
                </span>
                {item.fullName && (
                  <span className="ltr text-[11px] font-semibold text-[var(--ink-muted)]">
                    ({item.fullName})
                  </span>
                )}
              </div>
              {item.noteFromPaper && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-500/10 text-[var(--ink-muted)]">
                  في الورق: {item.noteFromPaper}
                </span>
              )}
            </div>

            <p className="text-sm leading-7 text-[var(--ink-primary)] font-medium">
              <strong className="text-[var(--ink-blue)]">المعنى: </strong>
              {item.arabicMeaning}
            </p>

            <div className="flex items-start gap-2 text-xs leading-6 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[var(--ink-secondary)]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--ink-green)] shrink-0 mt-1" />
              <span>
                <strong className="text-[var(--ink-green)]">مثال سريع: </strong>
                {item.quickExample}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
