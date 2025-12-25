import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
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
  Code2,
  Plus,
  Download,
  Copy,
  CheckCircle2,
  BookOpen,
  Database,
  Shield,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  FileJson,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock data
const userStories = [
  {
    id: '1',
    title: '인터뷰 노트 AI 요약',
    as_a: 'PM',
    i_want: '인터뷰 노트를 업로드하면 AI가 자동으로 요약해주는 기능',
    so_that: '분석 시간을 줄이고 빠르게 인사이트를 파악할 수 있다',
    acceptance_criteria: [
      { id: '1', given: '10,000자 이내의 인터뷰 노트가 있을 때', when: '요약 버튼을 클릭하면', then: '30초 이내에 3-5개의 핵심 포인트가 표시된다' },
      { id: '2', given: '요약 결과가 표시되었을 때', when: '핵심 포인트를 클릭하면', then: '해당 내용의 원문이 하이라이트된다' },
      { id: '3', given: '요약 결과가 마음에 들지 않을 때', when: '재생성 버튼을 클릭하면', then: '새로운 요약 결과가 생성된다' },
    ],
    priority: 'must',
    story_points: 8,
    prd_id: '1',
  },
  {
    id: '2',
    title: '요약 결과 수동 편집',
    as_a: 'UX 리서처',
    i_want: 'AI가 생성한 요약 결과를 직접 수정할 수 있는 기능',
    so_that: '누락되거나 잘못된 내용을 보완할 수 있다',
    acceptance_criteria: [
      { id: '1', given: '요약 결과가 표시되었을 때', when: '편집 버튼을 클릭하면', then: '요약 내용을 수정할 수 있는 에디터가 표시된다' },
      { id: '2', given: '요약 내용을 수정했을 때', when: '저장 버튼을 클릭하면', then: '수정된 내용이 저장되고 원본과 구분된다' },
    ],
    priority: 'must',
    story_points: 3,
    prd_id: '1',
  },
  {
    id: '3',
    title: '요약 품질 피드백',
    as_a: 'PM',
    i_want: '요약 결과에 대해 좋음/나쁨 피드백을 남기는 기능',
    so_that: 'AI 요약 품질을 지속적으로 개선할 수 있다',
    acceptance_criteria: [
      { id: '1', given: '요약 결과가 표시되었을 때', when: '👍 또는 👎 버튼을 클릭하면', then: '피드백이 저장되고 확인 메시지가 표시된다' },
    ],
    priority: 'should',
    story_points: 2,
    prd_id: '1',
  },
]

const policies = [
  {
    id: '1',
    category: '권한',
    title: '요약 기능 접근 권한',
    description: '모든 팀 멤버가 요약 기능을 사용할 수 있음. 단, 일 100회 제한.',
    severity: 'info',
  },
  {
    id: '2',
    category: '데이터',
    title: '요약 데이터 보존 정책',
    description: '생성된 요약은 원본 노트와 함께 영구 보존. 노트 삭제 시 요약도 함께 삭제.',
    severity: 'warning',
  },
  {
    id: '3',
    category: '보안',
    title: '외부 API 데이터 전송',
    description: 'OpenAI API로 인터뷰 내용 전송. 민감정보 마스킹 처리 필수.',
    severity: 'error',
  },
]

const dataModel = {
  entities: [
    {
      name: 'Summary',
      fields: [
        { name: 'id', type: 'uuid', description: '기본키' },
        { name: 'note_id', type: 'uuid', description: '원본 노트 FK' },
        { name: 'key_points', type: 'jsonb', description: '핵심 포인트 배열' },
        { name: 'model_version', type: 'string', description: '사용된 AI 모델 버전' },
        { name: 'is_edited', type: 'boolean', description: '수동 편집 여부' },
        { name: 'feedback', type: 'enum', description: 'good | bad | null' },
        { name: 'created_at', type: 'timestamp', description: '생성 시간' },
        { name: 'updated_at', type: 'timestamp', description: '수정 시간' },
      ],
    },
    {
      name: 'KeyPoint',
      fields: [
        { name: 'id', type: 'uuid', description: '기본키' },
        { name: 'summary_id', type: 'uuid', description: '요약 FK' },
        { name: 'content', type: 'text', description: '핵심 포인트 내용' },
        { name: 'source_start', type: 'integer', description: '원문 시작 위치' },
        { name: 'source_end', type: 'integer', description: '원문 끝 위치' },
        { name: 'order', type: 'integer', description: '표시 순서' },
      ],
    },
  ],
  relations: [
    { from: 'Summary', to: 'Note', type: 'many-to-one', description: '요약은 하나의 노트에 속함' },
    { from: 'KeyPoint', to: 'Summary', type: 'many-to-one', description: '핵심 포인트는 하나의 요약에 속함' },
  ],
}

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case 'must': return { variant: 'destructive', label: 'Must' }
    case 'should': return { variant: 'warning', label: 'Should' }
    case 'could': return { variant: 'secondary', label: 'Could' }
    case 'wont': return { variant: 'outline', label: "Won't" }
    default: return { variant: 'default', label: priority }
  }
}

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'error': return { icon: AlertTriangle, color: 'text-destructive' }
    case 'warning': return { icon: Shield, color: 'text-warning' }
    default: return { icon: CheckCircle2, color: 'text-success' }
  }
}

export function Handoff() {
  const [activeTab, setActiveTab] = useState('stories')
  const [selectedStory, setSelectedStory] = useState<typeof userStories[0] | null>(null)
  const [isAddStoryDialogOpen, setIsAddStoryDialogOpen] = useState(false)

  const exportToCSV = () => {
    const headers = ['ID', 'Title', 'As a', 'I want', 'So that', 'Priority', 'Story Points']
    const rows = userStories.map(s => [
      s.id, s.title, s.as_a, s.i_want, s.so_that, s.priority, s.story_points
    ])
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'user-stories.csv'
    a.click()
  }

  const exportToJSON = () => {
    const json = JSON.stringify(userStories, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'user-stories.json'
    a.click()
  }

  return (
    <div className="min-h-screen">
      <Header title="Dev Handoff" currentStatus="Ready for Dev" />

      <div className="p-6 animate-fade-in">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{userStories.length}</p>
                <p className="text-sm text-muted-foreground">유저 스토리</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent/20">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {userStories.reduce((acc, s) => acc + s.acceptance_criteria.length, 0)}
                </p>
                <p className="text-sm text-muted-foreground">수용 기준</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-success/10 to-transparent border-success/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-success/20">
                <Database className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{dataModel.entities.length}</p>
                <p className="text-sm text-muted-foreground">데이터 모델</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-warning/10 to-transparent border-warning/20">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-warning/20">
                <Shield className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{policies.length}</p>
                <p className="text-sm text-muted-foreground">정책 사항</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between mb-6">
            <TabsList>
              <TabsTrigger value="stories" className="gap-2">
                <BookOpen className="h-4 w-4" />
                유저 스토리
              </TabsTrigger>
              <TabsTrigger value="policies" className="gap-2">
                <Shield className="h-4 w-4" />
                정책/엣지케이스
              </TabsTrigger>
              <TabsTrigger value="data" className="gap-2">
                <Database className="h-4 w-4" />
                데이터 모델
              </TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={exportToCSV}>
                <Download className="h-4 w-4" />
                CSV
              </Button>
              <Button variant="outline" size="sm" className="gap-2" onClick={exportToJSON}>
                <FileJson className="h-4 w-4" />
                JSON
              </Button>
              <Button variant="gradient" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                Jira로 내보내기
              </Button>
            </div>
          </div>

          {/* User Stories Tab */}
          <TabsContent value="stories">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">총 {userStories.reduce((acc, s) => acc + s.story_points, 0)} 스토리 포인트</h3>
                <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsAddStoryDialogOpen(true)}>
                  <Plus className="h-4 w-4" />
                  스토리 추가
                </Button>
              </div>

              {userStories.map((story, index) => {
                const priority = getPriorityBadge(story.priority)
                return (
                  <Card
                    key={story.id}
                    glow
                    className={cn(
                      'cursor-pointer animate-fade-in',
                      `stagger-${index + 1}`
                    )}
                    style={{ animationFillMode: 'backwards' }}
                    onClick={() => setSelectedStory(story)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={priority.variant as any}>{priority.label}</Badge>
                            <Badge variant="outline">{story.story_points} SP</Badge>
                          </div>
                          <h4 className="font-semibold text-lg">{story.title}</h4>
                        </div>
                        <Code2 className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div className="p-4 rounded-lg bg-muted/30 mb-4">
                        <p className="text-sm">
                          <span className="text-muted-foreground">As a</span>{' '}
                          <span className="font-medium text-primary">{story.as_a}</span>,{' '}
                          <span className="text-muted-foreground">I want</span>{' '}
                          <span className="font-medium">{story.i_want}</span>,{' '}
                          <span className="text-muted-foreground">so that</span>{' '}
                          <span className="font-medium">{story.so_that}</span>.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">
                          수용 기준 ({story.acceptance_criteria.length})
                        </p>
                        {story.acceptance_criteria.slice(0, 2).map((ac) => (
                          <div key={ac.id} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">
                              <span className="text-accent">Given</span> {ac.given}{' '}
                              <span className="text-accent">When</span> {ac.when}{' '}
                              <span className="text-accent">Then</span> {ac.then}
                            </span>
                          </div>
                        ))}
                        {story.acceptance_criteria.length > 2 && (
                          <p className="text-sm text-muted-foreground ml-6">
                            + {story.acceptance_criteria.length - 2}개 더 보기
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Policies Tab */}
          <TabsContent value="policies">
            <div className="space-y-4">
              {policies.map((policy, index) => {
                const severity = getSeverityIcon(policy.severity)
                return (
                  <Card
                    key={policy.id}
                    className={cn(
                      'animate-fade-in',
                      `stagger-${index + 1}`
                    )}
                    style={{ animationFillMode: 'backwards' }}
                  >
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className={cn('p-2 rounded-lg', 
                        policy.severity === 'error' && 'bg-destructive/20',
                        policy.severity === 'warning' && 'bg-warning/20',
                        policy.severity === 'info' && 'bg-success/20'
                      )}>
                        <severity.icon className={cn('w-5 h-5', severity.color)} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline">{policy.category}</Badge>
                          <h4 className="font-medium">{policy.title}</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">{policy.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
              <Button variant="outline" className="w-full gap-2">
                <Plus className="h-4 w-4" />
                정책 추가
              </Button>
            </div>
          </TabsContent>

          {/* Data Model Tab */}
          <TabsContent value="data">
            <div className="grid gap-6">
              {/* Entities */}
              <div>
                <h3 className="font-semibold mb-4">엔티티</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dataModel.entities.map((entity, index) => (
                    <Card
                      key={entity.name}
                      className={cn(
                        'animate-fade-in',
                        `stagger-${index + 1}`
                      )}
                      style={{ animationFillMode: 'backwards' }}
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Database className="w-4 h-4 text-primary" />
                          {entity.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {entity.fields.map((field) => (
                            <div key={field.name} className="flex items-center justify-between text-sm py-1 border-b border-border/50 last:border-0">
                              <div className="flex items-center gap-2">
                                <code className="text-primary">{field.name}</code>
                                <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                                  {field.type}
                                </span>
                              </div>
                              <span className="text-xs text-muted-foreground">{field.description}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Relations */}
              <div>
                <h3 className="font-semibold mb-4">관계</h3>
                <div className="space-y-2">
                  {dataModel.relations.map((relation, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                    >
                      <Badge variant="outline">{relation.from}</Badge>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <Badge variant="outline">{relation.to}</Badge>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {relation.type}
                      </span>
                      <span className="text-sm text-muted-foreground flex-1">{relation.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="gap-2">
                <Copy className="h-4 w-4" />
                SQL 스키마 복사
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Story Detail Dialog */}
        <Dialog open={!!selectedStory} onOpenChange={() => setSelectedStory(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedStory && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={getPriorityBadge(selectedStory.priority).variant as any}>
                      {getPriorityBadge(selectedStory.priority).label}
                    </Badge>
                    <Badge variant="outline">{selectedStory.story_points} SP</Badge>
                  </div>
                  <DialogTitle>{selectedStory.title}</DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                  <div className="p-4 rounded-lg bg-muted/30">
                    <p>
                      <span className="text-muted-foreground">As a</span>{' '}
                      <span className="font-medium text-primary">{selectedStory.as_a}</span>,{' '}
                      <span className="text-muted-foreground">I want</span>{' '}
                      <span className="font-medium">{selectedStory.i_want}</span>,{' '}
                      <span className="text-muted-foreground">so that</span>{' '}
                      <span className="font-medium">{selectedStory.so_that}</span>.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">수용 기준 (Given-When-Then)</h4>
                    <div className="space-y-4">
                      {selectedStory.acceptance_criteria.map((ac, index) => (
                        <div key={ac.id} className="p-4 rounded-lg border border-border">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-medium text-muted-foreground">AC {index + 1}</span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <p><span className="text-accent font-medium">Given</span> {ac.given}</p>
                            <p><span className="text-accent font-medium">When</span> {ac.when}</p>
                            <p><span className="text-accent font-medium">Then</span> {ac.then}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" className="gap-2">
                    <Copy className="w-4 h-4" />
                    복사
                  </Button>
                  <Button variant="gradient" className="gap-2">
                    Jira 이슈 생성 <ExternalLink className="w-4 h-4" />
                  </Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Add Story Dialog */}
        <Dialog open={isAddStoryDialogOpen} onOpenChange={setIsAddStoryDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 유저 스토리 추가</DialogTitle>
              <DialogDescription>
                유저 스토리와 수용 기준을 정의하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <label className="text-sm font-medium mb-2 block">스토리 제목</label>
                <Input placeholder="예: 인터뷰 노트 AI 요약" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">As a</label>
                  <Input placeholder="역할" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-medium mb-2 block">I want</label>
                  <Input placeholder="원하는 기능" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">So that</label>
                <Input placeholder="기대 효과" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">우선순위</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="must">Must</SelectItem>
                      <SelectItem value="should">Should</SelectItem>
                      <SelectItem value="could">Could</SelectItem>
                      <SelectItem value="wont">Won't</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">스토리 포인트</label>
                  <Input type="number" min="1" max="13" placeholder="5" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">수용 기준 (Given-When-Then)</label>
                <Textarea placeholder="Given [상황]&#10;When [행동]&#10;Then [결과]" className="min-h-[100px]" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddStoryDialogOpen(false)}>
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

