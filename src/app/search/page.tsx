import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "검색 | HELLENSTEIN",
  description: "상품 검색",
};

export default function SearchPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>검색</h1>
        <p className={styles.lead}>상품명, 카테고리로 검색하세요.</p>
        <input type="search" placeholder="검색어 입력" className={styles.input} aria-label="검색" />
      </header>
      <section className={styles.content}>
        <p className={styles.empty}>검색 결과가 없습니다. 상품 목록에서 찾아보세요.</p>
        <Link href="/shop" className={styles.link}>쇼핑하기</Link>
      </section>
    </div>
  );
}
