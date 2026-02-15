"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./JournalSection.module.css";

const POSTS = [
  { id: "1", title: "The Architecture of Sleep", subtitle: "수면의 건축학", image: "/images/journal-01.jpg" },
  { id: "2", title: "Raw & Refined", subtitle: "날 것과 정제됨의 사이", image: "/images/journal-02.jpg" },
  { id: "3", title: "Silence in Texture", subtitle: "텍스처 속의 침묵", image: "/images/journal-03.jpg" },
];

function JournalCard({ post, index }: { post: (typeof POSTS)[0]; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/journal/${post.id}`} className={styles.cardLink}>
        <div className={styles.imageWrap}>
          {imgError ? (
            <div className={styles.placeholder} />
          ) : (
            <Image
              src={post.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className={styles.cardImage}
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <div className={styles.meta}>
          <span className={styles.cardTitle}>{post.title}</span>
          <span className={styles.cardSub}>{post.subtitle}</span>
        </div>
      </Link>
    </motion.article>
  );
}

export function JournalSection() {
  return (
    <section className={styles.section} aria-labelledby="journal-heading">
      <div className={styles.header}>
        <motion.h2
          id="journal-heading"
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Journal
        </motion.h2>
        <Link href="/journal" className={styles.viewAll}>
          View All
        </Link>
      </div>
      <div className={styles.grid}>
        {POSTS.map((post, i) => (
          <JournalCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </section>
  );
}
