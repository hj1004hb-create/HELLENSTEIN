import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "LIBRARY | HELLENSTEIN",
  description: "소재 가이드, 관리법, 텍스처. Feel the Fabric.",
};

const ITEMS = [
  { id: "1", title: "60수 면", subtitle: "직조 클로즈업", desc: "고밀도 면의 조직감과 바스락거리는 촉감.", image: "/images/texture-cotton.jpg", gradient: "linear-gradient(135deg, #f5f2ee 0%, #e5e0d8 100%)" },
  { id: "2", title: "구스 다운", subtitle: "복원력", desc: "눌렀다 떼면 살아나는 털의 탄력과 보온성.", image: "/images/texture-down.jpg", gradient: "linear-gradient(135deg, #e8e4df 0%, #d4cdc5 100%)" },
  { id: "3", title: "리넨", subtitle: "자연 주름", desc: "리넨 본연의 질감과 통기성.", image: "/images/texture-linen.jpg", gradient: "linear-gradient(135deg, #e0dcd5 0%, #c9c2b8 100%)" },
];

export default function LibraryPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>LIBRARY</p>
        <h1 className={styles.title}>Feel the Fabric</h1>
        <p className={styles.lead}>소재 가이드, 관리법, 텍스처를 경험하세요.</p>
      </header>
      <section className={styles.grid}>
        {ITEMS.map((item) => (
          <Link key={item.id} href={`/library/${item.id}`} className={styles.card}>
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
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </section>
      <nav className={styles.nav}>
        <Link href="/library/care">관리 가이드 (Care)</Link>
      </nav>
    </div>
  );
}
