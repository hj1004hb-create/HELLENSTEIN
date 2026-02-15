import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "JOURNAL | HELLENSTEIN",
  description: "에디토리얼, 수면의 건축학, Raw & Refined.",
};

const POSTS = [
  { id: "1", title: "The Architecture of Sleep", subtitle: "수면의 건축학", tagline: "구조적 미니멀리즘이 빚어내는 밤의 풍경", image: "/images/journal-01.jpg" },
  { id: "2", title: "Raw & Refined", subtitle: "날 것과 정제됨의 사이", tagline: "자연의 촉감을 그대로, 그러나 더 완벽하게", image: "/images/journal-02.jpg" },
  { id: "3", title: "Silence in Texture", subtitle: "텍스처 속의 침묵", tagline: "소리 없는 안락함을 듣다", image: "/images/journal-03.jpg" },
];

export default function JournalPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>JOURNAL</p>
        <h1 className={styles.title}>Stories</h1>
        <p className={styles.lead}>에디토리얼과 스타일링 이야기.</p>
      </header>
      <section className={styles.grid}>
        {POSTS.map((post) => (
          <Link key={post.id} href={`/journal/${post.id}`} className={styles.card}>
            <div className={styles.imageWrap}>
              <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className={styles.cardImage} />
            </div>
            <div className={styles.meta}>
              <span className={styles.cardTitle}>{post.title}</span>
              <span className={styles.cardSub}>{post.subtitle}</span>
              <p className={styles.tagline}>{post.tagline}</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
