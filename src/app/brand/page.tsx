import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "BRAND | HELLENSTEIN",
  description: "Urban Sanctuary. Sleep as Art. 헬렌스타인 브랜드 스토리.",
};

export default function BrandPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>BRAND</p>
        <h1 className={styles.title}>Sleep as Art.</h1>
        <p className={styles.lead}>
          수면은 단순한 휴식이 아닌, 하루를 완성하는 예술적 행위입니다.
        </p>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>Urban Sanctuary: 도심 속의 고요한 안식처</h2>
          <p>
            헬렌스타인은 침구를 단순한 생활용품이 아닌, 침실이라는 공간을 점유하는 하나의{' '}
            <strong>조형 오브제(Sculptural Object)</strong>로 정의합니다.
          </p>
          <p>
            우리는 불필요한 장식을 걷어내고, 소재 본연의 <strong>물성(Texture)</strong>과{' '}
            <strong>형태(Form)</strong>에 집중합니다. 구겨진 리넨의 자연스러운 주름, 빛을 머금은 면의
            부드러운 곡선, 그리고 무게감 있게 떨어지는 실루엣. 이 모든 디테일은 당신의 가장 사적인
            공간을 갤러리처럼 우아하고 정적인 안식처로 변화시킵니다.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.subtitle}>Sculptural Minimalism.</h2>
          <p>비움으로써 채워지는 공간의 미학. 헬렌스타인은 당신의 밤을 위한 가장 아름다운 배경이 됩니다.</p>
        </section>

        <nav className={styles.nav}>
          <Link href="/brand/craft">장인정신 (Craftsmanship) →</Link>
          <Link href="/shop">쇼핑하기</Link>
        </nav>
      </article>
    </div>
  );
}
