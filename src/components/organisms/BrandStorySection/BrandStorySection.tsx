"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./BrandStorySection.module.css";

export function BrandStorySection() {
  return (
    <section className={styles.section} aria-labelledby="brand-heading">
      <div className={styles.inner}>
        <div className={styles.textBlock}>
          <motion.h2
            id="brand-heading"
            className={styles.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Sculptural Minimalism.
          </motion.h2>
          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            헬렌스타인은 침구를 단순한 생활용품이 아닌, 침실이라는 공간을 점유하는 하나의{' '}
            <em>조형 오브제</em>로 정의합니다.
          </motion.p>
          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            불필요한 장식을 걷어내고, 소재 본연의 물성과 형태에 집중합니다.
            구겨진 리넨의 자연스러운 주름, 빛을 머금은 면의 부드러운 곡선.
            비움으로써 채워지는 공간의 미학.
          </motion.p>
        </div>
        <motion.div
          className={styles.imageWrap}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/brand-story.jpg"
            alt="리넨 침구의 자연스러운 주름과 텍스처"
            width={720}
            height={900}
            className={styles.image}
            sizes="(max-width: 767px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
