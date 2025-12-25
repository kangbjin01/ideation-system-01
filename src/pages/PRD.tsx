import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  FileText,
  Plus,
  Search,
  Edit3,
  Eye,
  Download,
  Copy,
  History,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lightbulb,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock PRD data
const prds = [
  {
    id: '1',
    title: 'AI 기반 자동 요약 기능 PRD',
    ideaTitle: 'AI 기반 자동 요약 기능',
    status: 'draft',
    version: 1,
    content: `# AI 기반 자동 요약 기능

## 1. 개요

### 1.1 배경
사용자 인터뷰 및 리서치 노트 분석에 평균 2시간 이상 소요되고 있음. 핵심 인사이트 추출이 분석자의 역량에 의존적.

### 1.2 목표
- 인터뷰 노트를 AI로 자동 요약하여 분석 시간 70% 단축
- 일관된 포맷으로 핵심 인사이트 추출
- 근거(원문)와 인사이트의 연결성 유지

## 2. 사용자 스토리

### 2.1 주요 사용자
- **PM/Founder**: 빠른 인사이트 파악 필요
- **UX 리서처**: 대량의 인터뷰 데이터 분석

### 2.2 핵심 유즈케이스
> "PM으로서, 인터뷰 노트를 업로드하면 자동으로 핵심 인사이트 3-5개가 추출되어, 빠르게 다음 액션을 결정하고 싶다."

## 3. 기능 요구사항

### 3.1 Must-have (MVP)
- [ ] 텍스트 노트 입력/업로드 (최대 10,000자)
- [ ] AI 요약 생성 (3-5개 핵심 포인트)
- [ ] 원문과 요약 연결 (클릭 시 원문 하이라이트)
- [ ] 요약 수동 편집 가능

### 3.2 Should-have
- [ ] 다중 노트 일괄 요약
- [ ] 요약 템플릿 커스터마이징
- [ ] 요약 품질 피드백 (좋음/나쁨)

### 3.3 Could-have
- [ ] 음성 파일 자동 트랜스크립션 후 요약
- [ ] 요약 결과 팀 공유

## 4. 기술 스펙

### 4.1 AI 모델
- GPT-4 Turbo API 사용
- Prompt Engineering으로 도메인 최적화
- Token 제한: 입력 8K, 출력 2K

### 4.2 데이터 흐름
\`\`\`
사용자 입력 → 전처리 → GPT API → 후처리 → 결과 표시
\`\`\`

## 5. 성공 지표

| 지표 | 목표 | 측정 방법 |
|------|------|----------|
| 요약 사용률 | 60% | 노트 생성 후 요약 기능 사용 비율 |
| 시간 절감 | 70% | 사용자 설문 |
| 요약 정확도 | 85% | 사용자 피드백 기반 |

## 6. 타임라인

- **Week 1-2**: API 연동 및 기본 UI
- **Week 3**: 프롬프트 튜닝 및 품질 개선
- **Week 4**: 베타 테스트 및 수정

## 7. 리스크 및 대응

| 리스크 | 심각도 | 대응책 |
|--------|--------|--------|
| LLM 환각 | 중 | 원문 연결로 검증 가능하게 |
| API 비용 | 중 | 캐싱 및 요약 재사용 |
| 응답 지연 | 하 | 스트리밍 응답 적용 |
`,
    createdAt: '2024-01-16',
    updatedAt: '2024-01-17',
    createdBy: 'PM Kim',
  },
  {
    id: '2',
    title: '팀 협업 대시보드 PRD',
    ideaTitle: '팀 협업 대시보드',
    status: 'review',
    version: 2,
    content: `# 팀 협업 대시보드

## 1. 개요
팀원들이 현재 진행 중인 아이디어의 상태를 한 눈에 파악할 수 있는 대시보드...

(상세 내용 생략)
`,
    createdAt: '2024-01-14',
    updatedAt: '2024-01-16',
    createdBy: 'PM Lee',
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'draft':
      return { variant: 'secondary', icon: Edit3, label: '작성 중' }
    case 'review':
      return { variant: 'warning', icon: Eye, label: '리뷰 중' }
    case 'approved':
      return { variant: 'validated', icon: CheckCircle2, label: '승인됨' }
    default:
      return { variant: 'default', icon: AlertCircle, label: '미정' }
  }
}

export function PRD() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPRD, setSelectedPRD] = useState<typeof prds[0] | null>(null)
  const [isPreviewMode, setIsPreviewMode] = useState(true)
  const [isNewPRDDialogOpen, setIsNewPRDDialogOpen] = useState(false)
  const [editContent, setEditContent] = useState('')

  return (
    <div className="min-h-screen">
      <Header title="PRD Builder" currentStatus="PRD Draft" />

      <div className="p-6 animate-fade-in">
        {/* Action Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="PRD 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Sparkles className="h-4 w-4" />
              AI 초안 생성
            </Button>
            <Button variant="gradient" size="sm" className="gap-2" onClick={() => setIsNewPRDDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              새 PRD
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* PRD List */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              PRD 목록
            </h3>
            {prds.map((prd, index) => {
              const status = getStatusBadge(prd.status)
              return (
                <Card
                  key={prd.id}
                  glow
                  className={cn(
                    'cursor-pointer animate-fade-in',
                    selectedPRD?.id === prd.id && 'border-primary ring-2 ring-primary/20',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                  onClick={() => {
                    setSelectedPRD(prd)
                    setEditContent(prd.content)
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant={status.variant as any} className="gap-1">
                        <status.icon className="w-3 h-3" />
                        {status.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">v{prd.version}</span>
                    </div>
                    <h4 className="font-medium mb-1">{prd.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      연결: {prd.ideaTitle}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{prd.createdBy}</span>
                      <span>{prd.updatedAt}</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* PRD Editor/Preview */}
          <div className="lg:col-span-2">
            {selectedPRD ? (
              <Card className="h-[calc(100vh-220px)] flex flex-col">
                <CardHeader className="border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{selectedPRD.title}</CardTitle>
                      <CardDescription>
                        버전 {selectedPRD.version} • 최종 수정: {selectedPRD.updatedAt}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={isPreviewMode ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setIsPreviewMode(true)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        미리보기
                      </Button>
                      <Button
                        variant={!isPreviewMode ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setIsPreviewMode(false)}
                      >
                        <Edit3 className="w-4 h-4 mr-1" />
                        편집
                      </Button>
                      <Button variant="outline" size="sm">
                        <History className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-6">
                  {isPreviewMode ? (
                    <div className="prose prose-sm prose-invert max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {editContent || selectedPRD.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <Textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="min-h-full font-mono text-sm resize-none"
                      placeholder="마크다운으로 PRD를 작성하세요..."
                    />
                  )}
                </CardContent>
                <div className="p-4 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="gap-1">
                      <Lightbulb className="w-3 h-3" />
                      연결된 아이디어: {selectedPRD.ideaTitle}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-1">
                      <Copy className="w-4 h-4" />
                      복사
                    </Button>
                    <Button variant="gradient" size="sm" className="gap-1">
                      Dev Handoff <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-[calc(100vh-220px)] flex items-center justify-center">
                <div className="text-center">
                  <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">PRD를 선택하세요</h3>
                  <p className="text-muted-foreground mb-4">
                    왼쪽 목록에서 PRD를 선택하거나 새 PRD를 생성하세요.
                  </p>
                  <Button variant="gradient" onClick={() => setIsNewPRDDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    새 PRD 생성
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* New PRD Dialog */}
        <Dialog open={isNewPRDDialogOpen} onOpenChange={setIsNewPRDDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 PRD 생성</DialogTitle>
              <DialogDescription>
                검증된 아이디어를 선택하고 PRD를 작성하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-2 block">PRD 제목</label>
                <Input placeholder="예: AI 기반 자동 요약 기능 PRD" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">연결할 아이디어</label>
                <select className="w-full h-10 px-3 rounded-lg border border-input bg-card/50 text-sm">
                  <option value="">아이디어 선택</option>
                  <option value="1">AI 기반 자동 요약 기능</option>
                  <option value="2">팀 협업 대시보드</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">템플릿</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg border border-primary bg-primary/10 cursor-pointer">
                    <p className="font-medium text-sm">기본 PRD 템플릿</p>
                    <p className="text-xs text-muted-foreground">개요, 유저스토리, 요구사항, 지표</p>
                  </div>
                  <div className="p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer">
                    <p className="font-medium text-sm">간략 PRD</p>
                    <p className="text-xs text-muted-foreground">핵심 요구사항만</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/10 border border-accent/20">
                <Sparkles className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium text-sm">AI 초안 생성</p>
                  <p className="text-xs text-muted-foreground">
                    연결된 아이디어, 인사이트, 실험 결과를 바탕으로 PRD 초안을 자동 생성합니다.
                  </p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewPRDDialogOpen(false)}>
                취소
              </Button>
              <Button variant="gradient">생성</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

