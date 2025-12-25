# IdeationOps

> 증거 기반 아이디어 운영 플랫폼 - Discovery → PRD → Dev Handoff

스타트업과 초기 팀을 위한 아이디어 검증 및 개발 핸드오프 SaaS입니다.
"좋은 아이디어"가 아니라 **검증 가능한 증거 기반**으로 PRD를 만들고, **개발 착수 가능한 패키지**로 핸드오프합니다.

![IdeationOps Dashboard](./docs/dashboard.png)

## 🚀 핵심 기능

### 📊 Research & Evidence (증거 저장소)
- 인터뷰, 설문, 로그, 경쟁사 분석 등 리서치 결과 수집
- 메타데이터 태깅 및 신뢰도 평가
- 증거 → 인사이트 → 아이디어 연결

### 💡 Ideas Backlog
- 문제, 타겟, 가치 제안, 솔루션 정의
- 가설 및 리스크 관리
- 상태 기반 워크플로우 (Idea → Validated → Shipped)

### 🗺️ Mindmap
- 마크다운 기반 상세보기 지원
- 문제/페르소나/니즈/인사이트/기능/지표 노드 타입
- 노드 ↔ 아이디어/PRD 연결

### ⚖️ Scoring & Decisions
- ICE, RICE, WSJF 프레임워크 지원
- 점수 산정 근거 기록
- 결정 로그 (채택/보류/폐기 사유 및 조건)

### 🧪 Experiments
- 실험 템플릿 (랜딩/프로토타입/설문 등)
- 가설, 성공 기준, 측정 지표 정의
- 결과 리포트 및 Validated/Rejected 판정

### 📝 PRD Builder
- 마크다운 기반 PRD 작성
- 아이디어/인사이트/실험 결과 연결
- Export (Markdown/PDF)

### 🚀 Dev Handoff
- 유저 스토리 + Acceptance Criteria (Given-When-Then)
- 정책/엣지케이스 정의
- 데이터 모델 초안
- CSV/JSON Export (Jira/Linear 임포트 가능)

## 🛠️ 기술 스택

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui 스타일 컴포넌트
- **State**: Zustand
- **Routing**: React Router v6
- **Mindmap**: @xyflow/react (React Flow)
- **Markdown**: react-markdown + remark-gfm
- **Backend**: Supabase (Auth, Database, Storage)

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
# VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY 설정

# 개발 서버 실행
npm run dev
```

## 📁 프로젝트 구조

```
src/
├── components/
│   ├── layout/          # 레이아웃 컴포넌트 (Sidebar, Header 등)
│   └── ui/              # shadcn/ui 스타일 컴포넌트
├── lib/
│   ├── supabase.ts      # Supabase 클라이언트
│   └── utils.ts         # 유틸리티 함수
├── pages/               # 페이지 컴포넌트
├── stores/              # Zustand 스토어
└── types/               # TypeScript 타입 정의
```

## 🎨 디자인 시스템

- **Color Palette**: 다크 테마 기반, Purple-Cyan 그라디언트 액센트
- **Typography**: Outfit + JetBrains Mono
- **Components**: Glass morphism, Glow effects
- **Animations**: Staggered reveals, Smooth transitions

## 📋 워크플로우 상태

```
Idea → Discovery → Hypothesis → Scored → Selected
  → Experimenting → Validated/Rejected → PRD Draft
  → Ready for Dev → Building → Shipped → Learnings Logged
```

## 🗺️ 로드맵

### MVP (현재)
- [x] 프로젝트/워크스페이스 관리
- [x] Evidence 저장 및 Insight 카드
- [x] 아이디어 관리 및 상태 워크플로우
- [x] 마인드맵 (마크다운 지원)
- [x] 스코어링 (ICE/RICE)
- [x] 실험 설계 및 결과 리포트
- [x] PRD 빌더
- [x] Dev Handoff 패키지

### 향후 계획
- [ ] Jira/Linear 직접 연동
- [ ] 실시간 협업
- [ ] AI 기반 초안 생성
- [ ] 실험 랜딩/폼 내장 빌더

## 📄 라이선스

MIT

---

Made with ❤️ for Startup Teams
