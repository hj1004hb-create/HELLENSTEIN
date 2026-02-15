"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./TextureLibrarySection.module.css";

const ITEMS = [
  { id: "1", title: "60수 면", subtitle: "직조 클로즈업", image: "/images/texture-cotton.jpg", gradient: "linear-gradient(135deg, #f5f2ee 0%, #e5e0d8 100%)" },
  { id: "2", title: "구스 다운", subtitle: "복원력", image: "/images/texture-down.jpg", gradient: "linear-gradient(135deg, #e8e4df 0%, #d4cdc5 100%)" },
  { id: "3", title: "리넨", subtitle: "자연 주름", image: "/images/texture-linen.jpg", gradient: "linear-gradient(135deg, #e0dcd5 0%, #c9c2b8 100%)" },
];

export function TextureLibrarySection() {
  return (
    <section className={styles.section} aria-labelledby="texture-heading">
      <div className={styles.header}>
        <motion.h2
          id="texture-heading"
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Feel the Fabric
        </motion.h2>
        <p className={styles.subtitle}>텍스처 라이브러리</p>
      </div>
      <div className={styles.grid}>
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.id}
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link href={`/library/${item.id}`} className={styles.cardLink}>
              <div
                className={styles.cardBg}
                style={{
                  backgroundImage: `url(${item.image}), ${item.gradient}`,
                  backgroundSize: "cover, auto",
                  backgroundPosition: "center, 0 0",
                }}
              />
              <div className={styles.cardContent}>
                <span className={styles.cardTitle}>{item.title}</span>
                <span className={styles.cardSub}>{item.subtitle}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
