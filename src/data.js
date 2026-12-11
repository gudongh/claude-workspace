// 포트폴리오 내용의 출처: 경력기술서 (구동환)
// 전화번호는 공개하지 않습니다. 텍스트만 사용하고 회사 로고 이미지는 쓰지 않습니다.

export const profile = {
  name: 'dhkoo',
  fullName: '구동환',
  title: '백엔드 개발자 · AWS 인프라 운영',
  intro: 'C#·.NET 기반으로 10년 이상 개발해 왔고, 현재는 네모 백엔드 전반과 AWS 인프라를 운영하고 있습니다.',
  email: 'skandi567@naver.com',
  github: 'https://github.com/gudongh',
};

export const summary = [
  '네모 웹·앱의 매물·지도·검색 API와 직방 ‘상가·사무실’ 매물 연동 API 개발·운영',
  '네모의 기존 .NET 백엔드에 NestJS 서비스를 추가하고 병행 운영',
  'Azure → AWS 이관으로 클라우드 비용 약 60% 절감. ECS Fargate 자동 확장과 Aurora PostgreSQL 읽기·쓰기 분리 구성',
  'PostGIS 기반 지도 조회 쿼리 개선. 약 70만 건의 상업용 부동산 데이터로 지역별 임대시세 조회 API 개발',
  '직원 약 550명 규모의 ERP 구축, 종이 문서·승인 업무 전산화. 중단된 LIMS 인수 후 빌드 환경 재구성과 연동 복구',
];

export const skillGroups = [
  { label: '백엔드', items: ['C#', 'ASP.NET Core', 'EF Core', 'TypeScript', 'Node.js', 'NestJS', 'TypeORM'] },
  { label: '데이터베이스', items: ['Aurora PostgreSQL', 'PostgreSQL', 'PostGIS', 'SQL Server', 'Oracle', 'Redis'] },
  {
    label: '인프라·배포',
    items: ['AWS ECS Fargate', 'ALB', 'ECR', 'S3', 'CloudFront', 'Route 53', 'ACM', 'WAF', 'CloudWatch', 'Lambda', 'Docker', 'GitHub Actions', 'Azure DevOps'],
  },
  {
    label: '프론트엔드·업무 시스템',
    items: ['React', 'JavaScript', 'ASP.NET Web Forms', 'WinForms', 'WCF', 'jQuery', 'Bootstrap', 'RDLC'],
  },
];

export const career = [
  {
    company: '온하우스(직방)',
    role: '매니저',
    period: '2025.09 – 현재',
    bullets: [
      '네모 웹·앱 매물·지도·검색 API 및 중개 CRM·관리자 시스템 백엔드 개발·운영, 일부 기능 프론트엔드 병행',
      'NestJS 서비스 추가. 지도 클러스터링·매물 목록 API를 NestJS·TypeORM으로 구현 (JWT 인증, 가드·미들웨어)',
      'ECS Fargate·ALB 운영, GitHub Actions → ECR → ECS 배포 파이프라인 관리, Aurora PostgreSQL Writer·Reader 분리 운영',
      '직방 상가·사무실 매물 연동 API 개발·운영, CloudWatch Logs Insights로 방문·조회·문의 지표 추적',
      'AWS WAF 운영, Swagger UI 인증 적용, 배포 키를 GitHub Secrets·Google Cloud Secret Manager로 이관',
    ],
  },
  {
    company: '슈가힐(직방)',
    role: '책임',
    period: '2022.04 – 2025.09',
    bullets: [
      '네모 웹·앱, 직방 상가 서비스, 중개 CRM·관리자 시스템 백엔드 개발 (앱 다운로드 400만 회, 누적 매물 70만 건)',
      'Azure → AWS 이관 및 백엔드 API 개편으로 클라우드 비용 약 60% 절감',
      'ASP.NET Core 3.1·EF Core 3.1 → .NET 7·EF Core 7 업그레이드, 매물 이미지 S3 전환, 앱 푸시 SNS 연동',
      'AWS DMS로 SQL Server → Aurora PostgreSQL 이관, 레거시 테이블 정리 및 인덱스 재설계',
      'Redis 제거에 맞춰 지도 조회를 PostGIS 공간 쿼리로 전환, ORM N+1 문제 해결',
    ],
  },
  {
    company: '인터텍이티엘셈코(주)',
    role: '과장',
    period: '2016.04 – 2022.04',
    bullets: [
      '사내 업무관리 시스템(ERP) 구축 및 개편: 직원 약 550명의 종이 문서 업무를 전산화 (휴가·구매·승인)',
      '업무일지·인사·경비·출장 관리와 위치 기반 출퇴근 관리 구현, RDLC로 업무 문서 출력 개발',
      'ASP.NET Web Forms·WCF 기반 v1을 React·ASP.NET Core 3.1 API로 개편',
      '외주 개발 약 60% 진행 후 중단된 LIMS 인수: 빌드 환경 재구성, 프론트엔드·백엔드 연동 복구, 시험 성적서 출력 기능 완성',
    ],
  },
  {
    company: '지니집 코리아',
    role: '계장',
    period: '2015.04 – 2016.05',
    bullets: [
      '해외 구매대행 물류관리 시스템(WMS) 개발·운영 (C# WinForms, WCF, Oracle)',
      '입고·보관·출고 작업과 재고 관리 백오피스 개발, 범한판토스 물류 시스템 연동, 운송장·라벨 출력 구현',
    ],
  },
  {
    company: '와이엠팜(주)',
    role: '대리',
    period: '2013.01 – 2015.01',
    bullets: [
      '약국 의약품 재고관리 시스템 개발·운영 (C# WinForms, SQL Server)',
      '모스티소프트 외주 SI 참여: SK C&C 도시가스 통합 안전관리 시스템 백엔드 기능 개발 (C#, ASP.NET Web Forms, Oracle)',
    ],
  },
];

export const projects = [
  {
    title: '지역분석·임대시세 API',
    period: '2025.04 – 2025.07 · 슈가힐(직방)',
    description: '상업용 부동산 데이터 약 70만 건 기반의 지역별 임대시세 조회 API. PostGIS 쿼리 개선, 지도에서 캡처한 영역의 시세 통계를 집계합니다.',
    stack: ['PostGIS', 'PostgreSQL', 'ASP.NET Core'],
  },
  {
    title: 'Azure → AWS 클라우드 이관',
    period: '2023.08 – 2024.02 · 슈가힐(직방)',
    description: 'ECS Fargate로 단계적 이관하고 CPU·메모리 기준 자동 확장을 적용. DMS로 SQL Server를 Aurora PostgreSQL로 옮겨 클라우드 비용을 약 60% 절감했습니다.',
    stack: ['AWS ECS Fargate', 'Aurora PostgreSQL', 'AWS DMS'],
  },
  {
    title: '네모 매물·지도 API & 직방 상가·사무실 연동',
    period: '2025.09 – 현재 · 온하우스(직방)',
    description: '네모 웹·앱의 매물·지도·검색 API를 운영하고, 매물 정보를 직방 상가·사무실 서비스에 제공하는 백엔드 API를 개발·운영합니다.',
    stack: ['NestJS', 'TypeORM', 'AWS Lambda', 'API Gateway'],
  },
  {
    title: '사내 업무관리 시스템(ERP) 구축',
    period: '2016.04 – 2022.04 · 인터텍이티엘셈코(주)',
    description: '직원 약 550명의 종이 문서 업무를 전산화하고, ASP.NET Web Forms 기반 v1을 React·ASP.NET Core API로 개편했습니다.',
    stack: ['React', 'ASP.NET Core', 'SQL Server'],
  },
];

export const education = [
  { title: '동양미래대학교 컴퓨터정보공학 전문학사', meta: '2013.02 – 2016.02' },
  { title: '정보처리기사', meta: '2017.08 취득 · 한국산업인력공단' },
];

export const navItems = [
  { href: '#about', label: '소개' },
  { href: '#career', label: '경력' },
  { href: '#projects', label: '프로젝트' },
  { href: '#guestbook', label: '방명록' },
  { href: '#contact', label: '연락처' },
];
