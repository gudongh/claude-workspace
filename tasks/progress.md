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
