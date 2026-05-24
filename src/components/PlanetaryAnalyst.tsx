"use client";

import { useState, useCallback } from "react";
import { T, useLang } from "./lang";
import {
  ANALYST_QUESTIONS,
  ANALYST_LENSES,
  ANALYST_MATRIX,
} from "./content";

type LensKey = string | "all";

const INTRO: { en: string; zh: string } = {
  en: "Acting as planetary strategist, systems engineer, infrastructure analyst, climate coordinator, logistics planner and governance theorist — this console deconstructs how planetary systems hold together, where they fail, and what it would take to steer them deliberately.",
  zh: "以行星战略家、系统工程师、基础设施分析师、气候协调员、物流规划师与治理理论家的身份——本控制台从结构上解析：行星系统如何维系、在哪里失效、以及若要审慎掌舵它们，需要什么。",
};

const FALLBACK: { en: string; zh: string } = {
  en: "Analysis unavailable for this combination.",
  zh: "此组合的分析暂不可用。",
};

export default function PlanetaryAnalyst() {
  const { lang } = useLang();
  const [activeQuestion, setActiveQuestion] = useState(ANALYST_QUESTIONS[0].key);
  const [activeLens, setActiveLens] = useState<LensKey>("all");
  const [renderKey, setRenderKey] = useState(0);

  const selectQuestion = useCallback((key: string) => {
    setActiveQuestion(key);
    setRenderKey((k) => k + 1);
  }, []);

  const selectLens = useCallback((key: LensKey) => {
    setActiveLens(key);
    setRenderKey((k) => k + 1);
  }, []);

  const questionData = ANALYST_QUESTIONS.find((q) => q.key === activeQuestion) ?? ANALYST_QUESTIONS[0];
  const lensData = activeLens !== "all" ? ANALYST_LENSES.find((l) => l.key === activeLens) : null;

  function getAnalysis(qKey: string, lKey: string): { en: string; zh: string } {
    return ANALYST_MATRIX[qKey]?.[lKey] ?? FALLBACK;
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      {/* Header */}
      <div className="mb-5 md:mb-7">
        <p className="label-mono mb-2 text-orbit-400 uppercase tracking-widest text-[0.62rem]">
          AI · planetary analyst · 行星分析师
        </p>
        <h2 className="display text-2xl md:text-3xl text-steel-50 mb-3">
          <T v={{ en: "Consult the planetary strategist", zh: "咨询行星战略家" }} />
        </h2>
        <p className="mono text-[0.78rem] leading-relaxed text-steel-300 max-w-3xl">
          <T v={INTRO} />
        </p>
      </div>

      <div className="rule-orbit mb-5" />

      {/* Question selector */}
      <div className="mb-5">
        <p className="label-mono text-[0.6rem] uppercase tracking-widest text-steel-500 mb-2.5">
          {lang === "zh" ? "选择问题" : "Select question"}
        </p>
        <div className="flex flex-col gap-2">
          {ANALYST_QUESTIONS.map((q) => {
            const isActive = activeQuestion === q.key;
            return (
              <button
                key={q.key}
                onClick={() => selectQuestion(q.key)}
                className={[
                  "text-left rounded-lg border px-4 py-2.5 mono text-[0.75rem] leading-snug transition",
                  isActive
                    ? "border-orbit-500/70 bg-orbit-500/10 text-orbit-200"
                    : "border-steel-700/40 text-steel-400 hover:border-orbit-500/40 hover:text-steel-200",
                ].join(" ")}
              >
                <span className="mr-2 text-orbit-500/60 text-[0.6rem] align-middle">▸</span>
                <T v={q.q} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="rule-orbit mb-5" />

      {/* Lens selector */}
      <div className="mb-5">
        <p className="label-mono text-[0.6rem] uppercase tracking-widest text-steel-500 mb-2.5">
          {lang === "zh" ? "选择视角" : "Select lens"}
        </p>
        <div className="flex flex-wrap gap-2">
          {/* All lenses chip */}
          <button
            onClick={() => selectLens("all")}
            className={[
              "rounded-full border px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition",
              activeLens === "all"
                ? "border-steel-400/60 bg-steel-500/15 text-steel-200"
                : "border-steel-700/40 text-steel-500 hover:border-steel-500/50 hover:text-steel-300",
            ].join(" ")}
          >
            {lang === "zh" ? "全部视角" : "All lenses"}
          </button>

          {ANALYST_LENSES.map((lens) => {
            const isActive = activeLens === lens.key;
            return (
              <button
                key={lens.key}
                onClick={() => selectLens(lens.key)}
                className={[
                  "rounded-full border px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider transition",
                  isActive
                    ? "bg-[color:var(--lens-bg)] border-[color:var(--lens-border)] text-[color:var(--lens-text)]"
                    : "border-steel-700/40 text-steel-500 hover:text-steel-300",
                ].join(" ")}
                style={
                  isActive
                    ? ({
                        "--lens-bg": lens.accent + "22",
                        "--lens-border": lens.accent + "88",
                        "--lens-text": lens.accent,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                <T v={lens.role} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Output panel */}
      <div
        key={renderKey}
        className="rise-in rounded-xl border border-steel-700/30 bg-space-900/60 p-4 md:p-5"
      >
        {/* Terminal prompt line */}
        <div className="flex items-center gap-2 mb-4">
          <span className="mono text-orbit-500 text-[0.7rem]">▸</span>
          <span className="mono text-steel-500 text-[0.65rem] uppercase tracking-widest">
            {lang === "zh" ? "正在分析" : "analyzing"}
          </span>
          <span className="caret" />
        </div>

        {/* Active question summary */}
        <p className="mono text-[0.7rem] text-steel-400 mb-4 leading-relaxed">
          <span className="text-orbit-400">Q: </span>
          <T v={questionData.q} />
        </p>

        {activeLens === "all" ? (
          /* All-lenses grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ANALYST_LENSES.map((lens) => {
              const analysis = getAnalysis(activeQuestion, lens.key);
              return (
                <div
                  key={lens.key}
                  className="rounded-lg border border-steel-700/30 bg-space-950/70 p-3.5"
                  style={{ borderLeftColor: lens.accent, borderLeftWidth: "2px" }}
                >
                  <div className="flex items-baseline gap-2 mb-2">
                    <span
                      className="mono text-[0.62rem] uppercase tracking-wider font-semibold"
                      style={{ color: lens.accent }}
                    >
                      <T v={lens.role} />
                    </span>
                    <span className="mono text-[0.58rem] text-steel-600">
                      <T v={lens.gloss} />
                    </span>
                  </div>
                  <p className="mono text-[0.72rem] leading-relaxed text-steel-300">
                    <T v={analysis} />
                  </p>
                </div>
              );
            })}
          </div>
        ) : lensData ? (
          /* Single-lens view */
          <div>
            <div className="flex flex-wrap items-baseline gap-3 mb-3">
              <span
                className="mono text-[0.7rem] uppercase tracking-wider font-semibold"
                style={{ color: lensData.accent }}
              >
                <T v={lensData.role} />
              </span>
              <span className="mono text-[0.62rem] text-steel-500">
                — <T v={lensData.gloss} />
              </span>
            </div>
            <div
              className="rounded-lg border-l-2 pl-4 py-1"
              style={{ borderLeftColor: lensData.accent }}
            >
              <p className="mono text-[0.8rem] leading-loose text-steel-200">
                <T v={getAnalysis(activeQuestion, lensData.key)} />
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
