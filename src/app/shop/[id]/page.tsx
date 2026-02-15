import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SIGNATURE_PRODUCTS } from "@/lib/mockProducts";
import styles from "./page.module.css";

function formatPrice(n: number) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = SIGNATURE_PRODUCTS.find((p) => p.id === id);
  if (!product) return { title: "상품 | HELLENSTEIN" };
  return {
    title: `${product.nameEn} | HELLENSTEIN SHOP`,
    description: product.name,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = SIGNATURE_PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link href="/">홈</Link>
        <span>/</span>
        <Link href="/shop">샵</Link>
        <span>/</span>
        <span>{product.category}</span>
      </nav>

      <div className={styles.main}>
        <div className={styles.gallery}>
          <div className={styles.imageWrap}>
            <Image
              src={product.image}
              alt={product.name}
              width={720}
              height={900}
              className={styles.image}
              priority
              sizes="(max-width: 767px) 100vw, 60vw"
            />
          </div>
        </div>

        <div className={styles.info}>
          <h1 className={styles.title}>{product.nameEn}</h1>
          <p className={styles.nameKo}>{product.name}</p>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          <p className={styles.desc}>
            헬렌스타인 시그니처 라인. 소재 본연의 물성과 형태에 집중한 조형적 미니멀리즘으로
            침실을 우아한 안식처로 완성합니다.
          </p>
          <div className={styles.options}>
            <p className={styles.optionLabel}>옵션</p>
            <p className={styles.optionNote}>사이즈 · 컬러 선택 (상품별 상이)</p>
          </div>
          <div className={styles.ctaWrap}>
            <button type="button" className={styles.cartBtn}>
              장바구니 담기
            </button>
            <button type="button" className={styles.buyBtn}>
              바로 구매하기
            </button>
          </div>
          <section className={styles.detailSection}>
            <h3>오브제 이야기</h3>
            <p>
              불필요한 장식을 걷어내고, 소재의 질감과 실루엣만으로 전달하는 조용한 럭셔리.
            </p>
          </section>
          <section className={styles.detailSection}>
            <h3>소재 & 관리</h3>
            <p>드라이클리닝 권장. 직사광선을 피해 보관하세요.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
