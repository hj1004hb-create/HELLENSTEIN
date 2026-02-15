"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./page.module.css";

type Step = 1 | 2 | 3 | "analysis" | "result";

const STEP1_OPTIONS = [
  { value: "side", label: "옆으로" },
  { value: "back", label: "똑바로" },
  { value: "stomach", label: "엎드려서" },
];

const STEP2_OPTIONS = [
  { value: "hot", label: "더위" },
  { value: "cold", label: "추위" },
  { value: "normal", label: "보통" },
];

const STEP3_OPTIONS = [
  { value: "neck", label: "목 통증" },
  { value: "shoulder", label: "어깨 결림" },
  { value: "insomnia", label: "불면증" },
  { value: "none", label: "없음" },
];

export default function CuratorPage() {
  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState({ step1: "", step2: "", step3: "" });

  const handleStep1 = (value: string) => {
    setAnswers((a) => ({ ...a, step1: value }));
    setStep(2);
  };
  const handleStep2 = (value: string) => {
    setAnswers((a) => ({ ...a, step2: value }));
    setStep(3);
  };
  const handleStep3 = (value: string) => {
    setAnswers((a) => ({ ...a, step3: value }));
    setStep("analysis");
    setTimeout(() => setStep("result"), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>AI SLEEP CURATOR</p>
        <h1 className={styles.title}>Find Your Perfect Sleep</h1>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.section
              key="step1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className={styles.step}
            >
              <p className={styles.question}>주로 어떤 자세로 주무시나요?</p>
              <div className={styles.options}>
                {STEP1_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={styles.optionBtn}
                    onClick={() => handleStep1(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="step2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className={styles.step}
            >
              <p className={styles.question}>주무실 때 더위나 추위를 타시나요?</p>
              <div className={styles.options}>
                {STEP2_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={styles.optionBtn}
                    onClick={() => handleStep2(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="step3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className={styles.step}
            >
              <p className={styles.question}>특별히 불편한 곳이 있으신가요?</p>
              <div className={styles.options}>
                {STEP3_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    className={styles.optionBtn}
                    onClick={() => handleStep3(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </motion.section>
          )}

          {step === "analysis" && (
            <motion.section
              key="analysis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.step}
            >
              <p className={styles.analysisText}>수면 패턴을 분석 중입니다...</p>
              <div className={styles.loader} />
            </motion.section>
          )}

          {step === "result" && (
            <motion.section
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.result}
            >
              <h2 className={styles.resultTitle}>당신을 위한 수면 처방전</h2>
              <div className={styles.recommendations}>
                <div className={styles.recCard}>
                  <span className={styles.recLabel}>추천 베개</span>
                  <span className={styles.recName}>미디엄 하이 구스 다운</span>
                  <span className={styles.recReason}>
                    {answers.step1 === "side" ? "옆으로 자는 분의 목을 지지해 줍니다." : "편안한 높이로 목과 어깨를 지지합니다."}
                  </span>
                </div>
                <div className={styles.recCard}>
                  <span className={styles.recLabel}>추천 이불</span>
                  <span className={styles.recName}>보온 레벨 3 구스 다운</span>
                  <span className={styles.recReason}>
                    {answers.step2 === "cold" ? "추위를 타는 분께 최적입니다." : "적절한 보온과 통기성을 제공합니다."}
                  </span>
                </div>
              </div>
              <div className={styles.resultActions}>
                <Link href="/shop" className={styles.primaryBtn}>세트 장바구니 담기</Link>
                <button type="button" className={styles.secondaryBtn}>처방전 저장하기</button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {step !== "result" && step !== "analysis" && (
          <button
            type="button"
            className={styles.backBtn}
            onClick={() => setStep((s) => (s === 2 ? 1 : s === 3 ? 2 : s))}
          >
            ← 이전
          </button>
        )}
      </div>
    </div>
  );
}
