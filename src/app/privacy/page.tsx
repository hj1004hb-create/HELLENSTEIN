import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy | HELLENSTEIN",
  description: "개인정보 처리방침",
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>LEGAL</p>
        <h1 className={styles.title}>개인정보 처리방침</h1>
        <div className={styles.body}>
          <p>헬렌스타인은 이용자의 개인정보를 소중히 하며, 관련 법령을 준수합니다. 수집하는 개인정보 항목, 이용 목적, 보유 기간, 제3자 제공 등에 관한 사항을 안내합니다.</p>
          <p>자세한 내용은 고객 센터를 통해 문의해 주세요.</p>
        </div>
        <Link href="/" className={styles.back}>← 홈으로</Link>
      </article>
    </div>
  );
}
