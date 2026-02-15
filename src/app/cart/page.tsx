import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "장바구니 | HELLENSTEIN",
  description: "장바구니",
};

export default function CartPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>장바구니</h1>
      </header>
      <section className={styles.content}>
        <p className={styles.empty}>장바구니에 담긴 상품이 없습니다.</p>
        <Link href="/shop" className={styles.link}>쇼핑하러 가기</Link>
      </section>
    </div>
  );
}
