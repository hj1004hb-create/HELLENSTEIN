import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "FAQ | HELLENSTEIN",
};

const FAQ = [
  { q: "배송 기간은?", a: "주문 후 2–5 영업일 내 출고됩니다." },
  { q: "교환·반품은?", a: "수령일로부터 7일 이내, 미사용 시 가능. 고객 센터 문의." },
  { q: "세탁 방법은?", a: "구스 다운은 드라이클리닝, 커버는 30°C 이하 울 코스 권장." },
];

export default function FaqPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>FAQ</p>
        <h1 className={styles.title}>자주 묻는 질문</h1>
        <section className={styles.list}>
          {FAQ.map((item, i) => (
            <div key={i} className={styles.item}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>
        <Link href="/contact" className={styles.link}>추가 문의</Link>
      </article>
    </div>
  );
}
