import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

const POSTS: Record<string, { title: string; subtitle: string; tagline: string; body: string[] }> = {
  "1": {
    title: "The Architecture of Sleep",
    subtitle: "수면의 건축학",
    tagline: "구조적 미니멀리즘이 빚어내는 밤의 풍경",
    body: [
      "침구는 몸을 감싸는 가장 작은 건축물입니다. 헬렌스타인은 선과 면, 그리고 볼륨을 통해 침실의 구조를 재해석합니다.",
      "과장된 패턴 대신 정교한 스티치 라인 하나가 주는 긴장감, 그리고 쌓아 올려진 베개들이 만들어내는 조형적인 밸런스. 우리의 디자인은 시각적 소음을 제거하고, 오직 휴식의 본질만을 남기는 건축적 과정을 따릅니다.",
    ],
  },
  "2": {
    title: "Raw & Refined",
    subtitle: "날 것과 정제됨의 사이",
    tagline: "자연의 촉감을 그대로, 그러나 더 완벽하게",
    body: [
      "가공되지 않은 자연의 거친 질감(Raw)과 장인의 손길로 다듬어진 섬세함(Refined). 이 상반된 두 가지 속성의 공존이 헬렌스타인이 추구하는 럭셔리의 핵심입니다.",
      "흙, 돌, 그리고 마른 나무에서 영감을 얻은 컬러 팔레트와 피부에 닿는 순간 느껴지는 독보적인 부드러움의 조화. 우리는 소재가 가진 고유의 이야기를 당신의 침실로 초대합니다.",
    ],
  },
  "3": {
    title: "Silence in Texture",
    subtitle: "텍스처 속의 침묵",
    tagline: "소리 없는 안락함을 듣다",
    body: [
      "진정한 럭셔리는 눈에 보이지 않지만, 피부로 기억됩니다. 사각거리는 소리마저 고요하게 느껴지는 고밀도 면의 밀도감.",
      "공기처럼 가벼우면서도 포근하게 내려앉는 구스 다운의 무게. 우리의 텍스처 라이브러리는 시각을 넘어 청각과 촉각을 아우르는 공감각적 경험을 제안합니다. 고요함 속에서 비로소 선명해지는 감각의 울림을 경험해보세요.",
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = POSTS[id];
  if (!post) return { title: "JOURNAL | HELLENSTEIN" };
  return { title: `${post.title} | HELLENSTEIN JOURNAL`, description: post.tagline };
}

export default async function JournalArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = POSTS[id];
  if (!post) notFound();

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link href="/">홈</Link>
        <span>/</span>
        <Link href="/journal">저널</Link>
      </nav>
      <article className={styles.article}>
        <p className={styles.eyebrow}>JOURNAL</p>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.subtitle}>{post.subtitle}</p>
        <p className={styles.tagline}>{post.tagline}</p>
        <div className={styles.body}>
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <Link href="/journal" className={styles.back}>← 저널 목록</Link>
      </article>
    </div>
  );
}
