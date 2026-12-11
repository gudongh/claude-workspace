# claude-workspace

Claude Code 작업 폴더입니다.

## 폴더 구조

```
claude-workspace/
├── CLAUDE.md          # Claude Code 지침서 (작업 규칙)
├── SECURITY.md        # 🚨 비상 매뉴얼 (키 노출 시 대응 순서)
├── README.md          # 이 파일 (폴더 구조 안내)
├── .gitignore         # Git에서 제외할 파일 목록 (비밀 파일 보호)
├── .env               # 🔒 환경변수 (API 키 등) ※ Git에 절대 올리지 않음 (로컬 전용)
├── index.html         # 포트폴리오 페이지 (Vercel 배포 대상)
├── vercel.json        # Vercel 배포 설정 (깔끔한 URL, 보안 헤더)
└── tasks/
    ├── todo.md        # 할 일 체크리스트
    └── progress.md    # 작업 기록 (날짜별 append-only)
```

## 파일 설명

| 파일 | 역할 |
|---|---|
| `CLAUDE.md` | Claude Code가 매번 읽는 규칙서 (보안, 소통, 작업 방식) |
| `SECURITY.md` | 키가 노출됐을 때 따라 할 단계별 매뉴얼 |
| `.env` | 키 같은 비밀 값을 담는 파일. 코드에 직접 적지 않고 여기서 불러옵니다 |
| `tasks/todo.md` | 오늘 할 일과 진행 상황 체크리스트 |
| `tasks/progress.md` | 한 일을 날짜별로 기록하는 로그. 기존 내용은 지우지 않고 추가만 합니다 |
| `index.html` | 포트폴리오 웹페이지 |
| `vercel.json` | Vercel 배포 설정 (`.html` 없는 주소, 보안 헤더) |
| `.gitignore` | Git이 무시할 파일 목록. `.env`, 키 파일(`*.pem`, `*.key` 등), 백업(`*.bak`)이 여기에 포함됩니다 |

## 포트폴리오 배포 (Vercel)

- 배포할 파일: 레포 최상위 `index.html` (정적 HTML이라 빌드 명령은 필요 없음)
- Vercel 설정: Root Directory는 비워 두기(`/`), Framework Preset = `Other`, Output Directory는 비워 두기
- `vercel.json`: 깔끔한 URL(`.html` 없이) 설정과 기본 보안 헤더 포함

## 작업 흐름

1. `tasks/todo.md`에서 할 일 확인
2. 3단계 이상 작업은 계획을 먼저 적고 승인 후 실행
3. 완료 후 실제로 실행해서 결과 확인
4. `tasks/progress.md`에 기록
