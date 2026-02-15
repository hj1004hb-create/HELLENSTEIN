import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";

export const metadata: Metadata = {
  title: "Craftsmanship | HELLENSTEIN BRAND",
  description: "헬렌스타인 장인정신과 소재에 대한 이야기.",
};

export default function CraftPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>BRAND / CRAFT</p>
        <h1 className={styles.title}>Craftsmanship</h1>
        <p className={styles.lead}>장인의 손길로 다듬어진 섬세함.</p>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>Raw & Refined</h2>
          <p>
            가공되지 않은 자연의 거친 질감(Raw)과 장인의 손길로 다듬어진 섬세함(Refined).
            이 상반된 두 가지 속성의 공존이 헬렌스타인이 추구하는 럭셔리의 핵심입니다.
          </p>
          <p>
            흙, 돌, 그리고 마른 나무에서 영감을 얻은 컬러 팔레트와 피부에 닿는 순간 느껴지는
            독보적인 부드러움의 조화. 우리는 소재가 가진 고유의 이야기를 당신의 침실로 초대합니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>소재와 제작</h2>
          <p>
            모든 침구는 엄선된 원단과 충전재로 제작됩니다. 구스 다운은 호흡성이 뛰어나며,
            60수 이상의 고밀도 면은 오래 사용할수록 부드러워지는 특성을 가집니다.
            리넨은 자연스러운 주름과 통기성으로 사계절 편안함을 선사합니다.
          </p>
        </section>

        <nav className={styles.nav}>
          <Link href="/brand">← 브랜드 스토리</Link>
          <Link href="/library">소재 라이브러리</Link>
        </nav>
      </article>
    </div>
  );
}
