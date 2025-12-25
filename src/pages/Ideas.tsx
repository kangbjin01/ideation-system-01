import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Search,
  Plus,
  Lightbulb,
  Filter,
  MoreHorizontal,
  Target,
  Users,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  Layers,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { STAGES } from '@/types'
import type { IdeaStatus } from '@/types'

// Mock data
const ideas = [
  {
    id: '1',
    title: 'AI 기반 자동 요약 기능',
    problem: '사용자들이 긴 인터뷰 노트를 읽고 핵심을 파악하는데 시간이 많이 걸림',
    target: 'PM, UX 리서처',
    value_proposition: '인터뷰 노트를 자동으로 요약하여 핵심 인사이트를 빠르게 파악',
    solution_overview: 'LLM을 활용하여 인터뷰 노트를 요약하고 핵심 포인트 추출',
    status: 'Experimenting' as IdeaStatus,
    priority: 1,
    tags: ['AI', '자동화', 'MVP'],
    score: 85,
    hypotheses: [
      { id: '1', statement: 'AI 요약이 수동 요약 대비 70% 이상 시간을 절감할 것이다', validated: null },
      { id: '2', statement: '요약 정확도가 85% 이상일 것이다', validated: true },
    ],
    risks: [
      { id: '1', type: 'technology', description: 'LLM 비용 부담', severity: 'medium' },
      { id: '2', type: 'market', description: '사용자 신뢰도 부족', severity: 'low' },
    ],
    insight_count: 3,
    evidence_count: 5,
    created_at: '2024-01-15',
  },
  {
    id: '2',
    title: '팀 협업 대시보드',
    problem: '팀원들이 현재 어떤 아이디어가 진행 중인지 파악하기 어려움',
    target: '스타트업 팀 전체',
    value_proposition: '한 눈에 팀의 아이디어 파이프라인을 파악',
    solution_overview: '칸반 스타일의 대시보드로 모든 아이디어의 상태를 시각화',
    status: 'Validated' as IdeaStatus,
    priority: 2,
    tags: ['협업', 'UI', '대시보드'],
    score: 92,
    hypotheses: [
      { id: '1', statement: '대시보드가 팀 미팅 시간을 30% 줄일 것이다', validated: true },
    ],
    risks: [
      { id: '1', type: 'operational', description: '데이터 동기화 복잡성', severity: 'medium' },
    ],
    insight_count: 2,
    evidence_count: 4,
    created_at: '2024-01-12',
  },
  {
    id: '3',
    title: '모바일 앱 MVP',
    problem: '이동 중에 아이디어를 빠르게 기록하기 어려움',
    target: 'Founder, PM',
    value_proposition: '언제 어디서든 아이디어를 빠르게 캡처',
    solution_overview: '간단한 모바일 앱으로 음성/텍스트로 아이디어 기록',
    status: 'Hypothesis' as IdeaStatus,
    priority: 3,
    tags: ['모바일', '캡처', 'MVP'],
    score: 78,
    hypotheses: [
      { id: '1', statement: '모바일에서 아이디어 기록 빈도가 2배 증가할 것이다', validated: null },
    ],
    risks: [
      { id: '1', type: 'technology', description: '크로스플랫폼 개발 리소스', severity: 'high' },
      { id: '2', type: 'market', description: '웹만으로 충분할 수 있음', severity: 'medium' },
    ],
    insight_count: 1,
    evidence_count: 3,
    created_at: '2024-01-10',
  },
]

const getStatusVariant = (status: IdeaStatus) => {
  const map: Record<string, string> = {
    'Idea': 'idea',
    'Discovery': 'discovery',
    'Hypothesis': 'hypothesis',
    'Scored': 'scored',
    'Selected': 'selected',
    'Experimenting': 'experimenting',
    'Validated': 'validated',
    'Rejected': 'rejected',
    'PRD Draft': 'prd',
    'Ready for Dev': 'dev',
    'Building': 'building',
    'Shipped': 'shipped',
  }
  return map[status] || 'default'
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high': return 'text-destructive bg-destructive/10'
    case 'medium': return 'text-warning bg-warning/10'
    case 'low': return 'text-success bg-success/10'
    default: return 'text-muted-foreground bg-muted'
  }
}

export function Ideas() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIdea, setSelectedIdea] = useState<typeof ideas[0] | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header title="아이디어" currentStatus="Hypothesis" />

      <div className="p-6 animate-fade-in">
        {/* Action Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="아이디어 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              필터
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Layers className="h-4 w-4" />
              칸반 보기
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="gradient" size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  새 아이디어
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>새 아이디어 등록</DialogTitle>
                  <DialogDescription>
                    문제와 솔루션, 가설을 명확히 정의하세요.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">아이디어 제목</label>
                    <Input placeholder="아이디어의 핵심을 요약한 제목" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">해결하려는 문제</label>
                    <Textarea placeholder="사용자가 겪고 있는 문제를 상세히 설명하세요" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">타겟 사용자</label>
                      <Input placeholder="예: PM, 스타트업 Founder" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">상태</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="상태 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          {STAGES.slice(0, 5).map((stage) => (
                            <SelectItem key={stage.id} value={stage.status}>
                              {stage.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">가치 제안</label>
                    <Textarea placeholder="이 솔루션이 제공하는 핵심 가치" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">솔루션 개요</label>
                    <Textarea placeholder="솔루션을 어떻게 구현할 것인지 간략히" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">태그</label>
                    <Input placeholder="태그를 쉼표로 구분하여 입력" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    취소
                  </Button>
                  <Button variant="gradient">저장</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {ideas.map((idea, index) => (
            <Card
              key={idea.id}
              glow
              className={cn(
                'cursor-pointer group animate-fade-in',
                `stagger-${index + 1}`
              )}
              style={{ animationFillMode: 'backwards' }}
              onClick={() => setSelectedIdea(idea)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Lightbulb className="w-4 h-4 text-primary" />
                    </div>
                    <Badge variant={getStatusVariant(idea.status) as any}>
                      {idea.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="text-right mr-2">
                      <p className="text-lg font-bold text-primary">{idea.score}</p>
                      <p className="text-xs text-muted-foreground">점수</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors mt-3">
                  {idea.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {idea.problem}
                </p>

                {/* Target & Tags */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="tag">
                    <Users className="w-3 h-3" />
                    {idea.target}
                  </span>
                </div>

                {/* Hypotheses */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span>{idea.hypotheses.filter(h => h.validated === true).length}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-destructive" />
                    <span>{idea.hypotheses.filter(h => h.validated === false).length}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{idea.hypotheses.filter(h => h.validated === null).length}</span>
                  </div>
                </div>

                {/* Risks */}
                <div className="flex items-center gap-2 mb-4">
                  {idea.risks.slice(0, 2).map((risk) => (
                    <span
                      key={risk.id}
                      className={cn('tag', getSeverityColor(risk.severity))}
                    >
                      <AlertTriangle className="w-3 h-3" />
                      {risk.type === 'technology' ? '기술' : risk.type === 'market' ? '시장' : '운영'}
                    </span>
                  ))}
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">진행도</span>
                    <span className="font-medium">{Math.round((STAGES.findIndex(s => s.status === idea.status) + 1) / STAGES.length * 100)}%</span>
                  </div>
                  <Progress value={(STAGES.findIndex(s => s.status === idea.status) + 1) / STAGES.length * 100} />
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Lightbulb className="w-3 h-3" />
                      {idea.insight_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      {idea.evidence_count}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{idea.created_at}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Idea Detail Dialog */}
        <Dialog open={!!selectedIdea} onOpenChange={() => setSelectedIdea(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedIdea && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Lightbulb className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <DialogTitle className="text-xl">{selectedIdea.title}</DialogTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={getStatusVariant(selectedIdea.status) as any}>
                          {selectedIdea.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          스코어: <span className="font-bold text-primary">{selectedIdea.score}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <Tabs defaultValue="overview" className="mt-4">
                  <TabsList>
                    <TabsTrigger value="overview">개요</TabsTrigger>
                    <TabsTrigger value="hypotheses">가설</TabsTrigger>
                    <TabsTrigger value="risks">리스크</TabsTrigger>
                    <TabsTrigger value="develop">디벨롭</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">문제</h4>
                        <p className="text-sm">{selectedIdea.problem}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">타겟</h4>
                        <p className="text-sm">{selectedIdea.target}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">가치 제안</h4>
                      <p className="text-sm">{selectedIdea.value_proposition}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">솔루션 개요</h4>
                      <p className="text-sm">{selectedIdea.solution_overview}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedIdea.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="hypotheses" className="space-y-4">
                    {selectedIdea.hypotheses.map((hypothesis) => (
                      <Card key={hypothesis.id}>
                        <CardContent className="p-4 flex items-center justify-between">
                          <p className="text-sm">{hypothesis.statement}</p>
                          <div className="flex items-center gap-2">
                            {hypothesis.validated === true && (
                              <Badge variant="validated">검증됨</Badge>
                            )}
                            {hypothesis.validated === false && (
                              <Badge variant="rejected">기각됨</Badge>
                            )}
                            {hypothesis.validated === null && (
                              <Badge variant="secondary">검증 대기</Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    <Button variant="outline" className="w-full gap-2">
                      <Plus className="w-4 h-4" />
                      가설 추가
                    </Button>
                  </TabsContent>

                  <TabsContent value="risks" className="space-y-4">
                    {selectedIdea.risks.map((risk) => (
                      <Card key={risk.id}>
                        <CardContent className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className={cn('tag', getSeverityColor(risk.severity))}>
                              <AlertTriangle className="w-3 h-3" />
                              {risk.severity === 'high' ? '높음' : risk.severity === 'medium' ? '중간' : '낮음'}
                            </span>
                            <p className="text-sm">{risk.description}</p>
                          </div>
                          <Badge variant="outline">
                            {risk.type === 'technology' ? '기술' : risk.type === 'market' ? '시장' : '운영'}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                    <Button variant="outline" className="w-full gap-2">
                      <Plus className="w-4 h-4" />
                      리스크 추가
                    </Button>
                  </TabsContent>

                  <TabsContent value="develop">
                    <div className="text-center py-8">
                      <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">디벨롭 패널에서 JTBD, 경쟁 대안, 차별점 등을 정리하세요.</p>
                      <Button variant="gradient" className="mt-4 gap-2">
                        디벨롭 시작 <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>

                <DialogFooter className="mt-6">
                  <Button variant="outline">실험 설계</Button>
                  <Button variant="outline">스코어링</Button>
                  <Button variant="gradient" className="gap-2">
                    PRD 작성 <ArrowRight className="w-4 h-4" />
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

