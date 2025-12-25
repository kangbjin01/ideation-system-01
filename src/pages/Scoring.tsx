import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent } from '@/components/ui/card'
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
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  BarChart3,
  Target,
  Zap,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  ArrowUpDown,
  Filter,
  FileText,
  History,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock data
const scoredIdeas = [
  {
    id: '1',
    title: 'AI 기반 자동 요약 기능',
    framework: 'ICE',
    scores: { impact: 9, confidence: 7, ease: 6 },
    totalScore: 378,
    rationales: {
      impact: '인터뷰 분석 시간을 70% 이상 줄일 수 있어 높은 임팩트 예상',
      confidence: 'LLM 기술 성숙도는 높지만, 도메인 특화 튜닝 필요',
      ease: 'API 연동은 쉽지만, 품질 보장을 위한 추가 작업 필요',
    },
    status: 'Experimenting',
    scoredAt: '2024-01-15',
    scoredBy: 'PM Kim',
  },
  {
    id: '2',
    title: '팀 협업 대시보드',
    framework: 'RICE',
    scores: { reach: 500, impact: 3, confidence: 90, effort: 4 },
    totalScore: 337.5,
    rationales: {
      reach: '현재 타겟 사용자 500명 전체에게 영향',
      impact: '팀 미팅 효율성 극대화로 높은 임팩트',
      confidence: '유사 기능 벤치마크 존재로 높은 확신',
      effort: '프론트엔드 2주, 백엔드 2주 예상',
    },
    status: 'Validated',
    scoredAt: '2024-01-14',
    scoredBy: 'PM Lee',
  },
  {
    id: '3',
    title: '모바일 앱 MVP',
    framework: 'ICE',
    scores: { impact: 7, confidence: 5, ease: 4 },
    totalScore: 140,
    rationales: {
      impact: '모바일 사용자 확보 가능하나 웹 우선 전략과 충돌',
      confidence: '모바일 수요 검증 부족',
      ease: '크로스플랫폼 개발 리소스 부담',
    },
    status: 'Hypothesis',
    scoredAt: '2024-01-13',
    scoredBy: 'PM Kim',
  },
]

const decisions = [
  {
    id: '1',
    ideaTitle: 'AI 기반 자동 요약 기능',
    decision: 'accepted',
    reason: 'MVP에 포함시켜 경쟁력 확보. LLM 비용은 초기에는 수용 가능한 수준.',
    assumptions: 'GPT-4 API 비용이 월 $500 이하로 유지될 것',
    objections: '기술팀에서 LLM 환각 문제 우려 제기',
    reviewConditions: '3개월 후 비용/정확도 재검토',
    participants: ['PM Kim', 'Tech Lead Park', 'Designer Lee'],
    createdAt: '2024-01-16',
  },
  {
    id: '2',
    ideaTitle: '팀 협업 대시보드',
    decision: 'accepted',
    reason: 'B2B 타겟 시 팀 협업 기능 필수. 경쟁사 대비 차별화 포인트.',
    assumptions: '팀 기능이 전환율을 20% 이상 높일 것',
    objections: '개인 사용자 우선 전략과 충돌 가능성',
    reviewConditions: 'Beta 출시 후 팀 생성률 30% 이상이면 확대',
    participants: ['PM Kim', 'CEO Choi'],
    createdAt: '2024-01-15',
  },
  {
    id: '3',
    ideaTitle: '모바일 앱 MVP',
    decision: 'deferred',
    reason: '웹 MVP 검증 이후 진행. 현재 리소스로는 웹 우선.',
    assumptions: null,
    objections: '일부 사용자가 모바일 우선 요청',
    reviewConditions: 'MAU 1,000명 달성 시 재검토',
    participants: ['PM Kim', 'Tech Lead Park'],
    createdAt: '2024-01-14',
  },
]

const getDecisionBadge = (decision: string) => {
  switch (decision) {
    case 'accepted':
      return { variant: 'validated', icon: CheckCircle2, label: '채택' }
    case 'rejected':
      return { variant: 'rejected', icon: XCircle, label: '폐기' }
    case 'deferred':
      return { variant: 'secondary', icon: Clock, label: '보류' }
    default:
      return { variant: 'default', icon: AlertCircle, label: '미정' }
  }
}

export function Scoring() {
  const [activeTab, setActiveTab] = useState('scoring')
  const [selectedIdea, setSelectedIdea] = useState<typeof scoredIdeas[0] | null>(null)
  const [isScoreDialogOpen, setIsScoreDialogOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header title="스코어링 & 결정" currentStatus="Scored" />

      <div className="p-6 animate-fade-in">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-6">
            <TabsList>
              <TabsTrigger value="scoring" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                스코어링
              </TabsTrigger>
              <TabsTrigger value="decisions" className="gap-2">
                <History className="h-4 w-4" />
                결정 로그
              </TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                필터
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <ArrowUpDown className="h-4 w-4" />
                정렬
              </Button>
              <Button variant="gradient" size="sm" className="gap-2" onClick={() => setIsScoreDialogOpen(true)}>
                <Plus className="h-4 w-4" />
                스코어링
              </Button>
            </div>
          </div>

          {/* Scoring Tab */}
          <TabsContent value="scoring">
            {/* Framework Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">ICE</p>
                      <p className="text-xs text-muted-foreground">Impact × Confidence × Ease</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold">RICE</p>
                      <p className="text-xs text-muted-foreground">Reach × Impact × Confidence ÷ Effort</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-success/10 to-transparent border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-success/20">
                      <Zap className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="font-semibold">WSJF</p>
                      <p className="text-xs text-muted-foreground">Weighted Shortest Job First</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scored Ideas List */}
            <div className="space-y-4">
              {scoredIdeas.map((idea, index) => (
                <Card
                  key={idea.id}
                  glow
                  className={cn(
                    'cursor-pointer animate-fade-in',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                  onClick={() => setSelectedIdea(idea)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="font-semibold text-lg">{idea.title}</h3>
                          <Badge variant="outline">{idea.framework}</Badge>
                          <Badge variant={idea.status === 'Validated' ? 'validated' : idea.status === 'Experimenting' ? 'experimenting' : 'hypothesis' as any}>
                            {idea.status}
                          </Badge>
                        </div>

                        {/* Scores */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          {Object.entries(idea.scores).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground capitalize">{key}</span>
                                <span className="text-sm font-medium">{value}</span>
                              </div>
                              <Progress value={key === 'reach' ? Math.min(value / 10, 100) : value * 10} className="h-1.5" />
                            </div>
                          ))}
                        </div>

                        {/* Rationale preview */}
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {Object.values(idea.rationales)[0]}
                        </p>
                      </div>

                      <div className="text-center ml-6">
                        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20">
                          <p className="text-3xl font-bold gradient-text">{idea.totalScore}</p>
                          <p className="text-xs text-muted-foreground">총점</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          by {idea.scoredBy} • {idea.scoredAt}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Decisions Tab */}
          <TabsContent value="decisions">
            <div className="space-y-4">
              {decisions.map((decision, index) => {
                const badge = getDecisionBadge(decision.decision)
                return (
                  <Card
                    key={decision.id}
                    glow
                    className={cn(
                      'animate-fade-in',
                      `stagger-${index + 1}`
                    )}
                    style={{ animationFillMode: 'backwards' }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            'p-2 rounded-lg',
                            decision.decision === 'accepted' && 'bg-success/20',
                            decision.decision === 'rejected' && 'bg-destructive/20',
                            decision.decision === 'deferred' && 'bg-muted'
                          )}>
                            <badge.icon className={cn(
                              'w-5 h-5',
                              decision.decision === 'accepted' && 'text-success',
                              decision.decision === 'rejected' && 'text-destructive',
                              decision.decision === 'deferred' && 'text-muted-foreground'
                            )} />
                          </div>
                          <div>
                            <h3 className="font-semibold">{decision.ideaTitle}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant={badge.variant as any}>{badge.label}</Badge>
                              <span className="text-xs text-muted-foreground">{decision.createdAt}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex -space-x-2">
                          {decision.participants.slice(0, 3).map((p, i) => (
                            <div
                              key={i}
                              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-background flex items-center justify-center text-xs font-medium"
                              title={p}
                            >
                              {p.charAt(p.length - 1)}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                            결정 사유
                          </p>
                          <p className="text-sm">{decision.reason}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {decision.assumptions && (
                            <div className="p-3 rounded-lg bg-muted/30">
                              <p className="text-xs font-medium text-muted-foreground mb-1">가정</p>
                              <p className="text-sm">{decision.assumptions}</p>
                            </div>
                          )}
                          {decision.objections && (
                            <div className="p-3 rounded-lg bg-muted/30">
                              <p className="text-xs font-medium text-muted-foreground mb-1">반대 의견</p>
                              <p className="text-sm">{decision.objections}</p>
                            </div>
                          )}
                        </div>

                        {decision.reviewConditions && (
                          <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                            <p className="text-xs font-medium text-accent mb-1">재검토 조건</p>
                            <p className="text-sm">{decision.reviewConditions}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Score Detail Dialog */}
        <Dialog open={!!selectedIdea} onOpenChange={() => setSelectedIdea(null)}>
          <DialogContent className="max-w-2xl">
            {selectedIdea && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedIdea.title}</DialogTitle>
                  <DialogDescription>
                    {selectedIdea.framework} 프레임워크 • 총점: {selectedIdea.totalScore}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                  {Object.entries(selectedIdea.scores).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium capitalize">{key}</span>
                        <span className="text-lg font-bold text-primary">{value}</span>
                      </div>
                      <Progress value={key === 'reach' ? Math.min(value / 10, 100) : value * 10} className="h-2 mb-2" />
                      <p className="text-sm text-muted-foreground">
                        {selectedIdea.rationales[key as keyof typeof selectedIdea.rationales]}
                      </p>
                    </div>
                  ))}
                </div>

                <DialogFooter>
                  <Button variant="outline">수정</Button>
                  <Button variant="gradient" className="gap-2">
                    <FileText className="w-4 h-4" />
                    결정 기록
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* New Score Dialog */}
        <Dialog open={isScoreDialogOpen} onOpenChange={setIsScoreDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 스코어링</DialogTitle>
              <DialogDescription>
                아이디어를 선택하고 프레임워크에 따라 점수를 매기세요.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-2 block">아이디어 선택</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="아이디어 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">AI 기반 자동 요약 기능</SelectItem>
                    <SelectItem value="2">팀 협업 대시보드</SelectItem>
                    <SelectItem value="3">모바일 앱 MVP</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">프레임워크</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="프레임워크 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ICE">ICE (Impact × Confidence × Ease)</SelectItem>
                    <SelectItem value="RICE">RICE (Reach × Impact × Confidence ÷ Effort)</SelectItem>
                    <SelectItem value="WSJF">WSJF (Weighted Shortest Job First)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Impact (1-10)</label>
                  <Input type="number" min="1" max="10" placeholder="7" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Confidence (1-10)</label>
                  <Input type="number" min="1" max="10" placeholder="8" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Ease (1-10)</label>
                  <Input type="number" min="1" max="10" placeholder="6" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">근거 (왜 이 점수인가?)</label>
                <Textarea placeholder="각 점수에 대한 근거를 설명하세요..." />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsScoreDialogOpen(false)}>
                취소
              </Button>
              <Button variant="gradient">저장</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

