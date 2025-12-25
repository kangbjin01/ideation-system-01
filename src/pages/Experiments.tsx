import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Plus,
  Search,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  ExternalLink,
  FileText,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock data
const experiments = [
  {
    id: '1',
    ideaTitle: 'AI 기반 자동 요약 기능',
    hypothesis: 'AI 요약 기능이 인터뷰 분석 시간을 70% 이상 줄일 것이다',
    method: '프로토타입 테스트',
    target_audience: 'PM 10명',
    duration: '2주',
    status: 'running',
    result: null,
    metrics: [
      { name: '분석 시간', target: '70% 감소', actual: '62% 감소' },
      { name: '정확도', target: '85% 이상', actual: '89%' },
    ],
    success_criteria: '분석 시간 70% 감소 & 정확도 85% 이상',
    external_url: 'https://forms.google.com/xxx',
    created_at: '2024-01-10',
  },
  {
    id: '2',
    ideaTitle: '팀 협업 대시보드',
    hypothesis: '팀 대시보드가 주간 미팅 시간을 30% 줄일 것이다',
    method: '랜딩 페이지 테스트',
    target_audience: '스타트업 팀 20개',
    duration: '1주',
    status: 'completed',
    result: 'validated',
    metrics: [
      { name: '관심 등록률', target: '20%', actual: '28%' },
      { name: '클릭률', target: '5%', actual: '7.2%' },
    ],
    success_criteria: '관심 등록률 20% 이상',
    external_url: null,
    created_at: '2024-01-05',
  },
  {
    id: '3',
    ideaTitle: '모바일 앱 MVP',
    hypothesis: '모바일 앱이 아이디어 기록 빈도를 2배 증가시킬 것이다',
    method: '설문 조사',
    target_audience: '기존 사용자 50명',
    duration: '1주',
    status: 'completed',
    result: 'rejected',
    metrics: [
      { name: '모바일 선호도', target: '60%', actual: '32%' },
      { name: '필요성 점수', target: '4/5', actual: '2.8/5' },
    ],
    success_criteria: '모바일 선호도 60% 이상',
    external_url: null,
    created_at: '2024-01-08',
  },
]

const getStatusBadge = (status: string, result: string | null) => {
  if (status === 'completed') {
    if (result === 'validated') {
      return { variant: 'validated', icon: CheckCircle2, label: '검증됨', color: 'text-success' }
    } else {
      return { variant: 'rejected', icon: XCircle, label: '기각됨', color: 'text-destructive' }
    }
  } else if (status === 'running') {
    return { variant: 'experimenting', icon: Play, label: '진행 중', color: 'text-warning' }
  }
  return { variant: 'secondary', icon: Clock, label: '예정', color: 'text-muted-foreground' }
}

export function Experiments() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedExperiment, setSelectedExperiment] = useState<typeof experiments[0] | null>(null)

  const filteredExperiments = experiments.filter(exp => {
    if (activeTab === 'running') return exp.status === 'running'
    if (activeTab === 'completed') return exp.status === 'completed'
    return true
  })

  return (
    <div className="min-h-screen">
      <Header title="실험" currentStatus="Experimenting" />

      <div className="p-6 animate-fade-in">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-warning/10 to-transparent border-warning/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-warning/20">
                <Play className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{experiments.filter(e => e.status === 'running').length}</p>
                <p className="text-sm text-muted-foreground">진행 중</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-success/10 to-transparent border-success/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-success/20">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{experiments.filter(e => e.result === 'validated').length}</p>
                <p className="text-sm text-muted-foreground">검증됨</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-destructive/10 to-transparent border-destructive/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-destructive/20">
                <XCircle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">{experiments.filter(e => e.result === 'rejected').length}</p>
                <p className="text-sm text-muted-foreground">기각됨</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {Math.round(experiments.filter(e => e.result === 'validated').length / experiments.filter(e => e.status === 'completed').length * 100)}%
                </p>
                <p className="text-sm text-muted-foreground">검증률</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs & Actions */}
        <div className="flex items-center justify-between mb-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">전체</TabsTrigger>
              <TabsTrigger value="running">진행 중</TabsTrigger>
              <TabsTrigger value="completed">완료</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <div className="relative max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="실험 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="gradient" size="sm" className="gap-2" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              새 실험
            </Button>
          </div>
        </div>

        {/* Experiments List */}
        <div className="space-y-4">
          {filteredExperiments.map((experiment, index) => {
            const status = getStatusBadge(experiment.status, experiment.result)
            return (
              <Card
                key={experiment.id}
                glow
                className={cn(
                  'cursor-pointer animate-fade-in',
                  `stagger-${index + 1}`
                )}
                style={{ animationFillMode: 'backwards' }}
                onClick={() => setSelectedExperiment(experiment)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        experiment.result === 'validated' && 'bg-success/20',
                        experiment.result === 'rejected' && 'bg-destructive/20',
                        experiment.status === 'running' && 'bg-warning/20'
                      )}>
                        <status.icon className={cn('w-5 h-5', status.color)} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={status.variant as any}>{status.label}</Badge>
                          <Badge variant="outline">{experiment.method}</Badge>
                        </div>
                        <h3 className="font-semibold">{experiment.ideaTitle}</h3>
                      </div>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      <p>{experiment.target_audience}</p>
                      <p>{experiment.duration}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30 mb-4">
                    <p className="text-sm font-medium text-primary mb-1">가설</p>
                    <p className="text-sm">{experiment.hypothesis}</p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {experiment.metrics.map((metric) => (
                      <div key={metric.name} className="text-center">
                        <p className="text-xs text-muted-foreground mb-1">{metric.name}</p>
                        <p className="text-sm font-medium">
                          <span className="text-muted-foreground">목표:</span> {metric.target}
                        </p>
                        {metric.actual && (
                          <p className={cn(
                            'text-sm font-bold',
                            experiment.result === 'validated' ? 'text-success' : 
                            experiment.result === 'rejected' ? 'text-destructive' : 'text-warning'
                          )}>
                            실제: {metric.actual}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      성공 기준: {experiment.success_criteria}
                    </p>
                    {experiment.external_url && (
                      <Button variant="ghost" size="sm" className="gap-1">
                        <ExternalLink className="w-4 h-4" />
                        외부 링크
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Add Experiment Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 실험 설계</DialogTitle>
              <DialogDescription>
                가설을 검증하기 위한 실험을 설계하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-2 block">연결할 아이디어</label>
                <select className="w-full h-10 px-3 rounded-lg border border-input bg-card/50 text-sm">
                  <option value="">아이디어 선택</option>
                  <option value="1">AI 기반 자동 요약 기능</option>
                  <option value="2">팀 협업 대시보드</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">가설</label>
                <Textarea placeholder="검증하고자 하는 가설을 명확히 작성하세요" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">실험 방법</label>
                  <select className="w-full h-10 px-3 rounded-lg border border-input bg-card/50 text-sm">
                    <option value="">방법 선택</option>
                    <option value="landing">랜딩 페이지</option>
                    <option value="survey">설문 조사</option>
                    <option value="prototype">프로토타입 테스트</option>
                    <option value="concierge">컨시어지 MVP</option>
                    <option value="preorder">사전 주문</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">기간</label>
                  <Input placeholder="예: 2주" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">대상</label>
                <Input placeholder="예: 스타트업 PM 20명" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">성공 기준</label>
                <Input placeholder="예: 전환율 20% 이상" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">외부 링크 (선택)</label>
                <Input placeholder="https://..." />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                취소
              </Button>
              <Button variant="gradient">실험 시작</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Experiment Detail Dialog */}
        <Dialog open={!!selectedExperiment} onOpenChange={() => setSelectedExperiment(null)}>
          <DialogContent className="max-w-2xl">
            {selectedExperiment && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={getStatusBadge(selectedExperiment.status, selectedExperiment.result).variant as any}>
                      {getStatusBadge(selectedExperiment.status, selectedExperiment.result).label}
                    </Badge>
                    <Badge variant="outline">{selectedExperiment.method}</Badge>
                  </div>
                  <DialogTitle>{selectedExperiment.ideaTitle}</DialogTitle>
                  <DialogDescription>
                    {selectedExperiment.target_audience} • {selectedExperiment.duration}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm font-medium text-primary mb-1">가설</p>
                    <p>{selectedExperiment.hypothesis}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">측정 지표</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedExperiment.metrics.map((metric) => (
                        <Card key={metric.name}>
                          <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground mb-2">{metric.name}</p>
                            <div className="flex items-baseline gap-2">
                              <p className="text-2xl font-bold">{metric.actual || '-'}</p>
                              <p className="text-sm text-muted-foreground">/ {metric.target}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30">
                    <p className="text-sm font-medium mb-1">성공 기준</p>
                    <p className="text-sm text-muted-foreground">{selectedExperiment.success_criteria}</p>
                  </div>
                </div>

                <DialogFooter>
                  {selectedExperiment.status === 'running' ? (
                    <>
                      <Button variant="outline" className="gap-2">
                        <Pause className="w-4 h-4" />
                        중단
                      </Button>
                      <Button variant="gradient" className="gap-2">
                        결과 기록 <ArrowRight className="w-4 h-4" />
                      </Button>
                    </>
                  ) : (
                    <Button variant="gradient" className="gap-2">
                      <FileText className="w-4 h-4" />
                      PRD로 이동
                    </Button>
                  )}
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

