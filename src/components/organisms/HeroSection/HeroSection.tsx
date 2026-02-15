"use client";

import { motion } from "framer-motion";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section className={styles.section} aria-label="메인 비주얼">
      <div className={styles.bgWrap}>
        <div className={styles.bgImage} />
      </div>
      <div className={styles.content}>
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          Urban Sanctuary
        </motion.p>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        >
          Sleep as Art.
        </motion.h1>
        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
        >
          수면은 단순한 휴식이 아닌, 하루를 완성하는 예술적 행위입니다.
        </motion.p>
      </div>
    </section>
  );
}
