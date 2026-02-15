import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact | HELLENSTEIN",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>CONTACT</p>
        <h1 className={styles.title}>고객 센터</h1>
        <p className={styles.lead}>주문, 배송, 교환·반품 문의를 남겨주시면 답변 드리겠습니다.</p>
        <section className={styles.section}>
          <p><strong>이메일</strong> contact@hellenstein.com</p>
          <p><strong>운영</strong> 평일 10:00–18:00</p>
        </section>
        <Link href="/" className={styles.back}>← 홈으로</Link>
      </article>
    </div>
  );
}
