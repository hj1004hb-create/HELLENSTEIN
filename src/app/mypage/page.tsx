import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "마이페이지 | HELLENSTEIN",
};

export default function MypagePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>마이페이지</h1>
        <p className={styles.lead}>로그인 후 주문 조회와 회원 혜택을 이용하세요.</p>
      </header>
      <section className={styles.content}>
        <Link href="/cart" className={styles.card}>장바구니</Link>
        <Link href="/contact" className={styles.card}>주문·배송 문의</Link>
      </section>
    </div>
  );
}
