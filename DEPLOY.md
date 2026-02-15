# 배포 가이드 (GitHub + Vercel)

## 1. GitHub에 푸시

### 1) GitHub에서 새 저장소 생성
1. https://github.com/new 접속
2. Repository name: `hellenstein` (또는 원하는 이름)
3. Public 선택
4. **"Add a README file" 체크 해제** (이미 로컬에 있음)
5. Create repository 클릭

### 2) 로컬에서 원격 연결 및 푸시
프로젝트 폴더에서 터미널을 열고:

```bash
# 원격 저장소 추가 (YOUR_USERNAME을 본인 GitHub 아이디로 변경)
git remote add origin https://github.com/YOUR_USERNAME/hellenstein.git

# main 브랜치 푸시
git push -u origin main
```

---

## 2. Vercel에 연결

### 방법 A: Vercel 웹사이트 (권장)
1. https://vercel.com 접속 후 로그인 (GitHub 계정으로 가입/연결)
2. **Add New** → **Project** 클릭
3. **Import Git Repository**에서 방금 푸시한 `hellenstein` 저장소 선택
4. Framework Preset: **Next.js** (자동 감지됨)
5. **Deploy** 클릭
6. 배포 완료 후 `https://프로젝트명.vercel.app` URL 제공

### 방법 B: Vercel CLI
```bash
npm i -g vercel
vercel
```
프롬프트에 따라 GitHub 연결 후 배포
