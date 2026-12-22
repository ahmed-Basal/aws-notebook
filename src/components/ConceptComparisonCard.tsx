"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Compass,
  Scale,
  XCircle,
  Zap,
} from "lucide-react";
import type { ConceptComparison } from "@/types/notebook";

interface ConceptComparisonCardProps {
  comparison: ConceptComparison;
}

export default function ConceptComparisonCard({
  comparison,
}: ConceptComparisonCardProps) {
  const [activeTab, setActiveTab] = useState<"left" | "right">("left");

  useEffect(() => {
    setActiveTab("left");
  }, [comparison]);

  const current = activeTab === "left" ? comparison.left : comparison.right;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-bold text-[var(--ink-primary)] flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/35 text-sm">
              <Scale className="w-4 h-4 text-[var(--ink-blue)]" />
            </span>
            {comparison.title}
          </h3>
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">
            {comparison.subtitle}
          </p>
        </div>

        {/* Toggle Pills */}
        <div className="inline-flex p-1 rounded-xl notebook-card gap-1">
          <button
            onClick={() => setActiveTab("left")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "left"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-[var(--ink-secondary)] hover:bg-slate-500/10"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {comparison.left.tabLabel}
          </button>
          <button
            onClick={() => setActiveTab("right")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === "right"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-[var(--ink-secondary)] hover:bg-slate-500/10"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            {comparison.right.tabLabel}
          </button>
        </div>
      </div>

      {/* Active Comparison Card */}
      <div
        className={`notebook-card rounded-2xl p-4 sm:p-5 space-y-4 border-t-4 transition-colors ${
          activeTab === "left" ? "border-t-blue-500" : "border-t-emerald-500"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-heading text-base sm:text-lg font-bold text-[var(--ink-primary)]">
            {current.title}
          </h4>
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              activeTab === "left"
                ? "bg-blue-500/15 text-[var(--ink-blue)]"
                : "bg-emerald-500/15 text-[var(--ink-green)]"
            }`}
          >
            {current.badge}
          </span>
        </div>

        {/* Real-world Scenario */}
        <p className="text-sm leading-7 text-[var(--ink-secondary)]">
          <strong className="text-[var(--ink-primary)]">السيناريو الواقعي: </strong>
          {current.scenario}
        </p>

        {/* How it works step-by-step */}
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[var(--ink-muted)]">
            اللي بيحصل خطوة بخطوة:
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-primary)]">
            {current.howItWorks.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2 leading-6 bg-slate-500/5 px-3 py-1.5 rounded-lg"
              >
                <span className="mt-0.5 font-bold text-[var(--ink-blue)]">✦</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pros & Cons Grid */}
        <div className="grid sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl p-3.5 bg-emerald-500/8 border border-emerald-500/25 space-y-2">
            <div className="text-xs font-extrabold text-[var(--ink-green)] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              المميزات
            </div>
            <ul className="space-y-1.5">
              {current.pros.map((pro, i) => (
                <li
                  key={i}
                  className="text-xs leading-6 text-[var(--ink-primary)] flex items-start gap-1.5"
                >
                  <span className="text-[var(--ink-green)] font-bold">+</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl p-3.5 bg-rose-500/8 border border-rose-500/25 space-y-2">
            <div className="text-xs font-extrabold text-[var(--ink-red)] flex items-center gap-1.5">
              <XCircle className="w-4 h-4" />
              العيوب أو القيود
            </div>
            <ul className="space-y-1.5">
              {current.cons.map((con, i) => (
                <li
                  key={i}
                  className="text-xs leading-6 text-[var(--ink-primary)] flex items-start gap-1.5"
                >
                  <span className="text-[var(--ink-red)] font-bold">−</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* When to choose takeaway */}
        <div className="rounded-xl p-3.5 bg-amber-400/15 border border-amber-500/35 text-xs sm:text-sm leading-7 text-[var(--ink-primary)]">
          <strong className="text-[var(--ink-amber)]">🎯 إمتى تختاره؟ </strong>
          {current.whenToChoose}
        </div>
      </div>
    </div>
  );
}
