import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "관리 가이드 | HELLENSTEIN LIBRARY",
  description: "침구 세탁, 보관, 관리 방법.",
};

export default function CarePage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>LIBRARY / CARE</p>
        <h1 className={styles.title}>관리 가이드</h1>
        <p className={styles.lead}>침구를 오래 오래 사용하기 위한 관리법입니다.</p>

        <section className={styles.section}>
          <h2>세탁</h2>
          <p>구스 다운 이불·베개는 드라이클리닝을 권장합니다. 커버·리넨 제품은 30°C 이하 울 코스로 세탁하세요.</p>
        </section>
        <section className={styles.section}>
          <h2>보관</h2>
          <p>직사광선과 습기를 피해 통풍이 잘 되는 곳에 보관하세요. 비닐이 아닌 통기성 있는 보관용 봉투 사용을 권장합니다.</p>
        </section>
        <section className={styles.section}>
          <h2>배송</h2>
          <p>주문 후 2–5 영업일 내 배송됩니다. 제주·도서산간은 추가 소요될 수 있습니다.</p>
        </section>

        <Link href="/library" className={styles.back}>← 라이브러리</Link>
      </article>
    </div>
  );
}
