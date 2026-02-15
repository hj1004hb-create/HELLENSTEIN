# HELLENSTEIN 코드 아키텍처 및 기술 스택

본 문서는 프로젝트 요구사항(`docs/service_planning.md`, `docs/design_guide.md` 등)을 기반으로 헬렌스타인 웹 리디자인을 위한 기술 아키텍처를 정의합니다.

## 1. 기술 스택 선정 (Technology Stack Selection)
성능 최적화, SEO, 그리고 Vercel 배포에 최적화된 최신 안정화 버전의 산업 표준 기술들을 선정했습니다.

| 카테고리 | 기술 | 버전 | 선정 이유 |
| :--- | :--- | :--- | :--- |
| **프레임워크** | **Next.js** | **15.x (App Router)** | 모바일 리액트 앱의 표준입니다. 서버 사이드 렌더링(SEO), 자동 최적화, 그리고 Vercel과의 완벽한 통합을 제공합니다. |
| **언어** | **TypeScript** | **5.x** | 타입 안정성을 보장하여 버그를 줄이고, 견고한 아키텍처를 위한 코드 유지보수성을 향상시킵니다. |
| **스타일링** | **CSS Modules** | **Latest** | 스타일 충돌을 방지하는 스코프 스타일링을 제공하며, 표준 CSS 문법("Vanilla CSS"의 유연성)을 유지하면서 코드를 깔끔하게 관리할 수 있습니다. |
| **애니메이션** | **Framer Motion** | **Latest** | 리액트 진영에서 가장 강력한 애니메이션 라이브러리입니다. "Stylized Minimalism"과 요청된 커스텀 커서 인터랙션 구현에 필수적입니다. |
| **상태 관리** | **Zustand** | **Latest** | 가볍고 빠르며 확장 가능한 상태 관리 라이브러리입니다. "AI 큐레이터"나 "선물하기" 플로우 같은 전역 UI 상태 관리에 사용됩니다. |
| **아이콘** | **Lucide React** | **Latest** | 미니멀한 디자인 미학에 부합하는 깔끔하고 일관되며 가벼운 아이콘 세트입니다. |
| **배포** | **Vercel** | **-** | 별도의 설정이 필요 없는 배포, 엣지 캐싱, 글로벌 CDN을 제공하며 Next.js와 완벽하게 매칭됩니다. |
| **패키지 매니저** | **pnpm** | **Latest** | npm/yarn보다 빠르고 디스크 효율성이 뛰어납니다. |

---

## 2. 디렉토리 구조 (App Router)
확장성을 보장하기 위해 기능 중심(Feature-first) 구조와 아토믹 디자인(Atomic Design)의 하이브리드 구조를 따릅니다.

```
/
├── .github/                # GitHub Actions (CI/CD)
├── public/                 # 정적 자산 (폰트, 이미지, 아이콘)
├── src/
│   ├── app/                # Next.js 앱 라우터 (페이지 & 레이아웃)
│   │   ├── (marketing)/    # 마케팅 페이지 라우트 그룹 (홈, 브랜드)
│   │   ├── (shop)/         # 커머스 페이지 라우트 그룹
│   │   │   ├── bedding/
│   │   │   ├── pillows/
│   │   │   └── curated/    # AI 큐레이터 페이지
│   │   ├── api/            # API 라우트 (필요 시)
│   │   ├── layout.tsx      # 루트 레이아웃
│   │   └── page.tsx        # 홈 페이지
│   │
│   ├── components/         # 재사용 가능한 UI 컴포넌트
│   │   ├── atoms/          # 기본 빌딩 블록 (버튼, 인풋, 아이콘)
│   │   ├── molecules/      # 조합형 컴포넌트 (검색바, 상품카드)
│   │   ├── organisms/      # 복합 섹션 (헤더, 푸터, 히어로 섹션)
│   │   └── templates/      # 페이지 레이아웃
│   │
│   ├── features/           # 기능별 로직 & 컴포넌트
│   │   ├── ai-curator/     # AI 슬립 큐레이터 로직 & UI
│   │   ├── interaction/    # 커서 & 스크롤 기반 인터랙션
│   │   └── gifting/        # 선물하기 컨시어지 로직
│   │
│   ├── hooks/              # 커스텀 리액트 훅 (예: useScroll, useWindowSize)
│   ├── lib/                # 유틸리티 함수, 상수, 타입
│   │   ├── constants.ts
│   │   ├── utils.ts
│   │   └── types.ts
│   │
│   ├── styles/             # 전역 스타일 & 디자인 토큰
│   │   ├── globals.css     # CSS 초기화 & 전역 변수
│   │   ├── typography.css  # 폰트 정의
│   │   └── variables.css   # 색상 & 간격 토큰
│   │
│   └── store/              # 전역 상태 (Zustand 스토어)
│       ├── useCursorStore.ts
│       └── useCartStore.ts
│
├── docs/                   # 프로젝트 문서
├── .eslintrc.json          # 린트 설정
├── next.config.js          # Next.js 설정
├── tsconfig.json           # TypeScript 설정
└── package.json            # 의존성 관리
```

---

## 3. 핵심 기술 의사결정 (Core Technical Decisions)

### 3.1 스타일링 전략 (CSS Modules + Variables)
"Vanilla CSS"의 유연성과 "Stylized Minimalism"을 달성하기 위한 전략:
*   **CSS 객체:** 디자인 시스템(색상, 간격, 타이포그래피)을 관리하기 위해 `variables.css`에 정의된 네이티브 CSS 변수(`--color-primary`, `--spacing-lg`)를 사용합니다.
*   **스코프 스타일:** 스타일 누수를 방지하기 위해 각 컴포넌트는 고유한 `[Component].module.css`를 가집니다.
*   **반응형 디자인:** 모바일 우선(Mobile-first) 미디어 쿼리를 주로 CSS 유틸리티 클래스나 복잡한 경우 mixin을 통해 구현합니다.

### 3.2 애니메이션 아키텍처 (Framer Motion)
*   **페이지 전환:** 전역 `Template.tsx`가 페이지 간의 부드러운 페이드/슬라이드 전환을 처리합니다.
*   **커스텀 커서:** 전역 `CursorManager` 컴포넌트가 마우스 위치를 추적하고, 상점(`useCursorStore`)을 업데이트하여 `interaction_guide.md`에 정의된 커서 상태(Pointer, Text, View, Drag)를 변경합니다.
*   **스크롤 애니메이션:** 패럴랙스 효과와 등장 애니메이션을 위해 `useScroll`과 `useTransform`을 사용합니다.

### 3.3 AI 슬립 큐레이터 (클라이언트 사이드 로직)
*   초기 MVP 단계에서는 "AI" 로직이 클라이언트 사이드에서 실행되는 **결정론적 규칙 기반 엔진(Deterministic Rule-based Engine)**으로 구현됩니다.
*   **상태:** 멀티 스텝 폼의 진행 상황과 사용자 답변은 로컬 Zustand 스토어에 저장됩니다.
*   **결과 생성:** 로직 유틸리티(`lib/recommendationEngine.ts`)가 입력값(예: 옆으로 잠 + 추위 탐)을 특정 상품 ID로 매핑합니다.

### 3.4 이미지 최적화 (Next/Image)
*   모든 이미지는 `<Image />` 컴포넌트를 사용하여 자동 리사이징, 지연 로딩(Lazy Loading), 포맷 변환(WebP/AVIF)을 처리합니다.
*   **아트 디렉션:** `sizes` prop을 엄격하게 사용하여 뷰포트(데스크탑 vs 모바일)에 맞는 최적의 해상도를 제공합니다.

---

## 4. 개발 표준 (Development Standards)

### 4.1 코딩 가이드라인
*   **엄격한 타입:** `noImplicitAny`를 true로 설정합니다. 모든 props와 state는 정의된 인터페이스를 가져야 합니다.
*   **컴포넌트 합성:** "Prop Drilling"을 피합니다. 자식(children) props를 사용한 합성 패턴이나, 적절한 경우 Context/Zustand를 사용합니다.
*   **시맨틱 HTML:** 접근성과 SEO를 위해 올바른 태그(`<header>`, `<main>`, `<article>`, `<section>`)를 사용합니다.

### 4.2 Git 워크플로우
*   **메인 브랜치:** `main` (배포 가능한 프로덕션 코드)
*   **피처 브랜치:** `feature/feature-name` (예: `feature/ai-curator`)
*   **커밋 메시지:** Conventional Commits (예: `feat: add cursor interaction`, `fix: mobile menu bug`).

---

## 5. 배포 파이프라인 (Vercel)
1.  **GitHub 푸시:** 코드가 저장소에 푸시됩니다.
2.  **자동 빌드:** Vercel이 커밋을 감지하고 `pnpm build`를 실행합니다.
3.  **프리뷰 배포:** Pull Request에 대해 테스팅이 가능한 고유한 프리뷰 URL이 생성됩니다.
4.  **프로덕션 배포:** `main` 브랜치에 병합(Merge)되면 라이브 배포가 트리거됩니다.

이 아키텍처는 스택을 현대적이고 안정적으로 유지하면서, 프로젝트의 "프리미엄" 및 "Quiet Luxury" 기준을 충족하는 고성능의 유지보수 가능한 기반을 보장합니다.
