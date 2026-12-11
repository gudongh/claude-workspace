# 작업 기록 (progress)

> append-only: 기존 내용은 지우지 않고 아래에 날짜별로 추가합니다.

## 2026-12-11

1. CLAUDE.md 읽고 규칙 숙지
2. `tasks/` 폴더, `todo.md`, `progress.md` 생성
3. `SECURITY.md` (키 노출 등 비상 매뉴얼) 생성
4. `README.md` (폴더 구조 안내) 생성

## 2026-12-11 (포트폴리오 배포 준비)

1. `portfolio/vercel.json` 추가 (cleanUrls, 보안 헤더)
2. README에 Vercel 배포 방법 추가 (Root Directory = portfolio)
3. 배포 실행은 사용자가 Vercel에서 직접 진행

## 2026-12-11 (Vercel 404 수정)

1. 배포 404 원인: Root Directory가 레포 최상위로 잡혀 있을 가능성 → 최상위 `vercel.json` 추가 (`outputDirectory: portfolio`)

## 2026-12-11 (포트폴리오 React 재구성)

1. 경력기술서 기반으로 React(Vite) 포트폴리오로 재구성 (src/, vite.config.js, package.json)
2. 전화번호 제외, 회사 로고 미사용, 수치는 원문 유지
3. api/config.js를 ESM 문법으로 변경 (package.json type: module 때문)
4. 방명록을 React 컴포넌트로 이전 (Supabase messages, /api/config 사용)
5. vercel.json을 Vite 빌드(npm run build → dist)로 변경
6. 경력기술서.pdf를 .gitignore에 추가 (전화번호 포함)

## 2026-12-11 (디자인 개편)

1. 편집물 스타일로 재디자인 (종이 배경, 잉크색 본문, 포인트 색 1개, 등폭 글꼴 날짜)
2. 섹션 번호 추가, 경력 타임라인, 프로젝트 2열 격자
3. 글꼴: Noto Sans KR, JetBrains Mono (Google Fonts)
