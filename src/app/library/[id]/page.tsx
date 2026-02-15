import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

const ITEMS: Record<string, { title: string; subtitle: string; body: string }> = {
  "1": {
    title: "60수 면",
    subtitle: "직조 클로즈업",
    body: "고밀도 면은 직조가 촘촘해 오래 사용할수록 부드러워지며, 바스락거리는 소리마저 은은합니다. 헬렌스타인 베딩은 60수 이상의 면을 사용하여 피부에 닿는 순간부터 다른 촉감을 선사합니다.",
  },
  "2": {
    title: "구스 다운",
    subtitle: "복원력과 보온",
    body: "구스 다운은 눌렀다 떼면 원래 형태로 돌아오는 탄력이 뛰어납니다. 공기층을 형성해 보온하면서도 통기성이 좋아 사계절 사용하기에 적합합니다. 호흡하는 침구의 감각을 경험해보세요.",
  },
  "3": {
    title: "리넨",
    subtitle: "자연 주름",
    body: "염색하지 않은 리넨은 자연스러운 주름과 거친 듯 부드러운 질감이 특징입니다. 통기성이 뛰어나 여름에도 시원하고, 세탁할수록 부드러워지는 소재입니다.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = ITEMS[id];
  if (!item) return { title: "LIBRARY | HELLENSTEIN" };
  return { title: `${item.title} | HELLENSTEIN LIBRARY`, description: item.subtitle };
}

export default async function LibraryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = ITEMS[id];
  if (!item) notFound();

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link href="/">홈</Link>
        <span>/</span>
        <Link href="/library">라이브러리</Link>
      </nav>
      <article className={styles.article}>
        <p className={styles.eyebrow}>LIBRARY</p>
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.subtitle}>{item.subtitle}</p>
        <p className={styles.body}>{item.body}</p>
        <Link href="/library" className={styles.back}>← 소재 목록</Link>
      </article>
    </div>
  );
}
