import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Terms | HELLENSTEIN",
  description: "이용약관",
};

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>LEGAL</p>
        <h1 className={styles.title}>이용약관</h1>
        <div className={styles.body}>
          <p>헬렌스타인 서비스 이용약관입니다. 회원가입, 주문, 결제, 배송, 교환·반품 등에 관한 사항을 규정합니다.</p>
          <p>자세한 내용은 고객 센터를 통해 문의해 주세요.</p>
        </div>
        <Link href="/" className={styles.back}>← 홈으로</Link>
      </article>
    </div>
  );
}
