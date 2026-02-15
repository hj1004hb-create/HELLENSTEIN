import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "EVENTS | HELLENSTEIN",
  description: "프로모션, 멤버십 혜택.",
};

export default function EventsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>EVENTS</p>
        <h1 className={styles.title}>Events & Benefits</h1>
        <p className={styles.lead}>프로모션과 멤버십 혜택을 확인하세요.</p>
      </header>
      <section className={styles.content}>
        <div className={styles.card}>
          <h2>첫 구매 10% 할인</h2>
          <p>회원 가입 후 첫 구매 시 10% 할인을 적용해 드립니다. 일부 상품 제외.</p>
        </div>
        <div className={styles.card}>
          <h2>무료 배송</h2>
          <p>5만 원 이상 구매 시 전 상품 무료 배송입니다.</p>
        </div>
        <div className={styles.card}>
          <h2>선물 포장</h2>
          <p>집들이, 예단, 결혼 등 상황별 선물 포장을 신청할 수 있습니다.</p>
          <Link href="/contact">문의하기</Link>
        </div>
      </section>
    </div>
  );
}
