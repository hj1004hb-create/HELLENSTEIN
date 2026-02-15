# 헬렌스타인 (HELLENSTEIN) 웹 리디자인 프로젝트 To-Do List

이 문서는 **비개발자**도 프로젝트의 진행 상황을 쉽게 파악하고 관리할 수 있도록 작성된 단계별(Phase) 작업 목록입니다.
각 항목은 이미 작성된 기획 및 디자인 문서들을 기반으로 하며, 최적의 개발 방식(Best Practice)을 반영하여 구성되었습니다.

---

## 📂 참고 문서 목록 (Reference Docs)
모든 작업은 아래 문서들을 기준으로 진행됩니다.
*   `[Code Arch]`: `docs/code_architecture.md` (기술 스택 및 구조)
*   `[Design]`: `docs/design_guide.md` (디자인 시스템)
*   `[Interact]`: `docs/interaction_guide.md` (인터랙션 및 커서)
*   `[Service]`: `docs/service_planning.md` (서비스 기획)
*   `[Wireframe]`: `docs/wireframe.md` (화면 구성)

---

## **Phase 1: 프로젝트 환경 설정 (Environment Setup)**
*공사의 기초를 다지는 단계입니다. 최신 기술 스택을 설치하고 배포 환경을 연결합니다.*

- [ ] **GitHub 저장소 생성 및 연동**
    - `[Code Arch > 5. 배포 파이프라인]`
    - GitHub에 새로운 Private Repository 생성.
    - 로컬 프로젝트 폴더와 Git 연동.
- [ ] **Next.js 15 프로젝트 초기화**
    - `[Code Arch > 1. 기술 스택 선정]`
    - 명령 실행: `npx create-next-app@latest`
    - 설정: App Router(Yes), TypeScript(Yes), ESLint(Yes), Tailwind(No), `src/` directory(Yes), App Router(Yes), import alias(@/*).
- [ ] **필수 라이브러리 설치**
    - `[Code Arch > 1. 기술 스택 선정]`
    - 스타일링: `pnpm add sass` (또는 CSS Modules 기본 사용)
    - 애니메이션: `pnpm add framer-motion`
    - 상태관리: `pnpm add zustand`
    - 아이콘: `pnpm add lucide-react`
    - 유틸리티: `pnpm add clsx clsx-merge` (클래스 이름 관리용 추천)
- [ ] **디렉토리 구조 세팅**
    - `[Code Arch > 2. 디렉토리 구조]`
    - `src/components/(atoms, molecules, organisms, templates)` 폴더 생성.
    - `src/features/(ai-curator, interaction, gifting)` 폴더 생성.
    - `src/styles`, `src/store`, `src/lib` 폴더 생성.
- [ ] **Vercel 배포 연결**
    - `[Code Arch > 5. 배포 파이프라인]`
    - Vercel 대시보드에서 GitHub 저장소 import.
    - `main` 브랜치에 푸시하면 자동으로 배포되도록 설정 확인.

---

## **Phase 2: 디자인 시스템 구축 (Design Foundation)**
*브랜드의 "룩앤필(Look & Feel)"을 코드로 정의하는 단계입니다.*

- [ ] **폰트 적용 (Typography)**
    - `[Design > 3. 타이포그래피]`
    - 영문(Display): **Playfair Display** (Google Fonts에서 로드 또는 로컬 파일 `public/fonts`에 저장).
    - 국/영문(Body): **Pretendard** (CDN 방식 또는 로컬 파일 적용).
    - `src/styles/typography.css`에 폰트 패밀리 및 기본 스타일 정의.
- [ ] **컬러 변수 및 초기화 (Global Styles)**
    - `[Design > 2. 컬러 시스템]`
    - `src/styles/globals.css` 및 `variables.css` 작성.
    - CSS 변수 정의: `--color-primary(#111)`, `--color-bg(#FDFDFD)`, `--color-accent-orange(#E05D26)` 등.
    - 기본 리셋(Reset CSS) 적용.
- [ ] **공통 UI 컴포넌트 개발 (Atoms)**
    - `[Design > 5. UI & 레이아웃]`
    - **Button:** Primary(Orange), Secondary(Underline), Ghost 스타일 구현.
    - **Input/Form:** 미니멀한 입력 필드 스타일링.
    - **Icon Wrapper:** Lucide 아이콘을 일관되게 보여줄 래퍼 컴포넌트.

---

## **Phase 3: 핵심 인터랙션 구현 (Interactive Core)**
*헬렌스타인만의 독특한 "조작감"을 만드는 핵심 단계입니다.*

- [ ] **전역 커서 상태 관리 (Cursor Store)**
    - `[Interact > 2. 커서 시스템]`
    - `src/store/useCursorStore.ts` 생성 (Zustand 사용).
    - 상태 정의: `type` (default, pointer, text, view, drag).
    - **주의:** Next.js App Router에서 Hydration 오류가 없도록 클라이언트 컴포넌트 패턴 준수.
- [ ] **커스텀 커서 컴포넌트 개발**
    - `[Interact > 2. 커서 시스템]`
    - `src/features/interaction/CustomCursor.tsx` 구현.
    - `framer-motion`을 사용하여 마우스 움직임 추적 및 상태별 형태 변화(원형 ↔ 텍스트바 ↔ 뷰어) 애니메이션 구현.
    - 모바일에서는 렌더링되지 않도록 처리 (`window.innerWidth` 체크).
- [ ] **드래그 인터랙션 훅 개발**
    - `[Interact > 3. 드래그 인터랙션]`
    - `src/hooks/useDraggable.ts` (가칭) 구현.
    - 마우스 이벤트(Down, Move, Up)에 따라 드래그 상태를 감지하고 커서 스토어 업데이트.

---

## **Phase 4: 주요 페이지 및 기능 구현 (Page & Feature Implementation)**
*실제 사용자가 보게 될 화면들을 순차적으로 만듭니다.*

### 4-1. 공통 레이아웃 (Layout)
- [ ] **헤더 (GNB) 개발**
    - `[Wireframe > 2.1 글로벌 네비게이션 바]`
    - 데스크탑: 로고 좌측/중앙, 메뉴 중앙, 아이콘 우측.
    - 모바일: 햄버거 메뉴 및 슬라이드 드로어 구현.
    - 스크롤 시 배경색 변화 등 인터랙션 추가.
- [ ] **푸터 (Footer) 개발**
    - `[Wireframe > 2.2 홈 페이지]`
    - 미니멀한 4-5 컬럼 그리드 레이아웃.

### 4-2. 홈 페이지 (Home)
- [ ] **히어로 섹션 (Hero Section)**
    - `[Design > 4. 이미지 가이드라인]`, `[Interact > 3. 드래그 인터랙션]`
    - 전체 화면 비디오/이미지 슬라이더.
    - 드래그 가능한 인터랙션 적용.
    - 타이포그래피 등장 애니메이션 (Framer Motion).
- [ ] **섹션별 컴포넌트 조립**
    - 브랜드 스토리(텍스트+이미지), 시그니처 컬렉션(가로 스크롤), 텍스처 라이브러리 프리뷰 등 `page.tsx`에 배치.

### 4-3. 쇼핑 & 상품 상세 (Shop & PDP)
- [ ] **상품 리스트 페이지 (PLP)**
    - `[Design > 4. 이미지 가이드라인]`
    - Packshot 스타일의 그리드 레이아웃 구현.
    - 상품 카드 Hover 인터랙션 (이미지 확대/교체).
- [ ] **상품 상세 페이지 (PDP)**
    - `[Wireframe > 2.4 상품 상세 페이지]`
    - 좌측 갤러리/우측 정보 레이아웃 (데스크탑).
    - **Sticky CTA** (스크롤 시 따라다니는 구매 버튼) 구현.
    - "AI Sleep Curator" 진입 버튼 배치.

### 4-4. AI 슬립 큐레이터 (AI Curator)
- [ ] **큐레이터 로직 구현**
    - `[Code Arch > 3.3 AI 슬립 큐레이터]`
    - `src/features/ai-curator/recommendationEngine.ts` 작성.
    - 입력값(자세, 체온 등)에 따른 결정론적(Rule-based) 추천 로직 구현.
- [ ] **멀티 스텝 폼 UI 개발**
    - `[Service > 4. 핵심 서비스 전략 > B]`
    - 단계별 질문 화면(Step 1, 2, 3) 및 진행 바 구현.
    - 결과 페이지(처방전 카드) 디자인 및 "세트 담기" 기능 연결.

---

## **Phase 5: 데이터 연동 및 콘텐츠 작업 (Data & Content)**
*더미 데이터를 실제 콘텐츠로 채우고 기능을 완성합니다.*

- [ ] **Mock Data 구축 (임시)**
    - 초기 개발을 위해 `src/lib/mockData.ts`에 상품, 카테고리, 리뷰 등의 더미 데이터 생성 (추후 CMS 연동 시 교체).
- [ ] **이미지/비디오 자산 최적화**
    - `[Code Arch > 3.4 이미지 최적화]`
    - 모든 이미지는 WebP/AVIF 포맷으로 변환.
    - Next.js `<Image />` 컴포넌트의 `sizes` 속성 최적화.
    - 비디오는 압축하여 용량 줄임 (배경용).
- [ ] **SEO 메타데이터 설정**
    - 각 페이지(`page.tsx`)별 `metadata` 객체(title, description, openGraph) 작성.

---

## **Phase 6: 최종 검수 및 배포 (Verification & Deployment)**
*오픈 전 마지막 점검 단계입니다.*

- [ ] **반응형 디자인 검수**
    - 데스크탑(1440px+), 노트북, 태블릿(768px), 모바일(375px) 해상도별 레이아웃 깨짐 확인.
- [ ] **성능 최적화 (Lighthouse)**
    - 크롬 개발자 도구 Lighthouse 점수 측정.
    - LCP(최대 콘텐츠 렌더링), CLS(레이아웃 이동) 지표 개선.
- [ ] **접근성(Accessibility) 체크**
    - 키보드 탭(Tab) 키로 모든 메뉴 접근 가능한지 확인.
    - 이미지 `alt` 태그 누락 확인.
- [ ] **최종 배포 (Production Deploy)**
    - Vercel 프로덕션 도메인 연결 및 최종 배포 확인.

---

> **Tip for User:** 개발자에게 작업을 지시할 때, 현재 진행 중인 **Phase**와 **Task 번호**를 전달하면 소통이 훨씬 명확해집니다. (예: "Phase 3의 전역 커서 상태 관리 작업 먼저 진행해주세요.")
