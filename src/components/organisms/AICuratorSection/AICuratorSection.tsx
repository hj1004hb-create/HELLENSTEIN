"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./AICuratorSection.module.css";

export function AICuratorSection() {
  return (
    <section className={styles.section} aria-labelledby="curator-heading">
      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 id="curator-heading" className={styles.title}>
            Find Your Perfect Sleep
          </h2>
          <p className={styles.subtitle}>
            수면 자세, 체온, 불편한 부위를 알려주시면 맞춤 침구를 추천해 드립니다.
          </p>
          <Link href="/curator" className={styles.cta}>
            진단 시작하기
          </Link>
        </motion.div>
        <div className={styles.bgPattern} aria-hidden />
      </div>
    </section>
  );
}
