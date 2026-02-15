import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SIGNATURE_PRODUCTS } from "@/lib/mockProducts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "SHOP | HELLENSTEIN",
  description: "호텔 컬렉션, 베딩, 베개. 헬렌스타인 공식 쇼핑.",
};

function formatPrice(n: number) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

export default function ShopPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>SHOP</p>
        <h1 className={styles.title}>The Hotel Collection</h1>
        <p className={styles.lead}>시그니처 라인과 베딩, 베개를 만나보세요.</p>
      </header>

      <nav className={styles.categories}>
        <Link href="/shop#bedding" className={styles.catLink}>Bedding</Link>
        <Link href="/shop#pillows" className={styles.catLink}>Pillows</Link>
        <Link href="/curator" className={styles.catLink}>AI Sleep Curator</Link>
      </nav>

      <section className={styles.grid} id="bedding">
        <h2 className={styles.sectionTitle}>Bedding</h2>
        <div className={styles.cards}>
          {SIGNATURE_PRODUCTS.filter((p) => p.category === "Bedding").map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={500}
                  className={styles.image}
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
              </div>
              <div className={styles.info}>
                <span className={styles.nameEn}>{product.nameEn}</span>
                <span className={styles.price}>{formatPrice(product.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.grid} id="pillows">
        <h2 className={styles.sectionTitle}>Pillows</h2>
        <div className={styles.cards}>
          {SIGNATURE_PRODUCTS.filter((p) => p.category === "Pillows").map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={500}
                  className={styles.image}
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
              </div>
              <div className={styles.info}>
                <span className={styles.nameEn}>{product.nameEn}</span>
                <span className={styles.price}>{formatPrice(product.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <p>나만의 침구를 찾고 싶다면</p>
        <Link href="/curator" className={styles.cta}>AI 슬립 큐레이터 진단하기</Link>
      </section>
    </div>
  );
}
