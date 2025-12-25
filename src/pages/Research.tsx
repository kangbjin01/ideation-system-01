import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent } from '@/components/ui/card'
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
  FileText,
  Link as LinkIcon,
  Image,
  Filter,
  MoreHorizontal,
  Lightbulb,
  ArrowRight,
  ExternalLink,
  Star,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock data
const evidences = [
  {
    id: '1',
    title: '사용자 인터뷰 - 김PM',
    content: '현재 아이디어 관리에 노션, 피그마, 엑셀을 혼용하고 있어 데이터가 분산되어 있다고 함. 특히 "왜 이 기능을 만들었는지" 근거를 추적하기 어렵다고 언급.',
    type: 'note',
    source_type: 'interview',
    tags: ['사용자니즈', 'PM', '분산관리'],
    confidence: 85,
    created_at: '2024-01-15',
    persona: 'PM/Founder',
  },
  {
    id: '2',
    title: '경쟁사 분석 - Linear',
    content: 'Linear는 이슈 트래킹에 집중하지만, 아이디어 검증 단계의 기능이 부족함. PRD 작성과 실험 설계 기능 없음.',
    type: 'note',
    source_type: 'competitor',
    tags: ['경쟁사', 'Linear', '기회영역'],
    confidence: 90,
    created_at: '2024-01-14',
    persona: null,
  },
  {
    id: '3',
    title: '설문 결과 요약',
    content: '응답자 67%가 아이디어에서 PRD까지 3개 이상의 도구를 사용한다고 응답. 평균 2.3시간을 문서 동기화에 소비.',
    type: 'file',
    source_type: 'survey',
    tags: ['설문', '도구분산', '시간낭비'],
    confidence: 92,
    created_at: '2024-01-13',
    persona: null,
  },
]

const insights = [
  {
    id: '1',
    observation: '사용자들은 아이디어 관리에 평균 3-4개의 도구를 사용하고 있다.',
    pattern: '도구 분산으로 인한 컨텍스트 스위칭과 데이터 동기화 문제 발생',
    insight: '올인원 아이디어 운영 플랫폼에 대한 강한 니즈가 존재한다.',
    implication: '"왜 이 기능을 만드는가"의 근거를 추적 가능한 형태로 연결하면 차별화 가능',
    confidence: 88,
    evidence_ids: ['1', '3'],
    tags: ['핵심인사이트', '도구통합'],
    created_at: '2024-01-16',
  },
  {
    id: '2',
    observation: '경쟁사들은 이슈 트래킹에 집중하고 있다.',
    pattern: '아이디어 → 검증 → PRD 단계의 도구가 부재',
    insight: 'Discovery 단계에 집중한 도구가 블루오션이다.',
    implication: 'PRD 이전 단계를 체계화하는 것이 PMF 달성의 핵심',
    confidence: 82,
    evidence_ids: ['2'],
    tags: ['경쟁분석', '블루오션'],
    created_at: '2024-01-16',
  },
]

const typeIcons: Record<string, React.ElementType> = {
  note: FileText,
  file: FileText,
  link: LinkIcon,
  image: Image,
}

const sourceTypeLabels: Record<string, string> = {
  interview: '인터뷰',
  survey: '설문',
  log: '로그',
  competitor: '경쟁사',
  other: '기타',
}

export function Research() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('evidences')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header title="리서치" currentStatus="Discovery" />

      <div className="p-6 space-y-6 animate-fade-in">
        {/* Action Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="증거, 인사이트 검색..."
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
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="gradient" size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  증거 추가
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>새 증거 추가</DialogTitle>
                  <DialogDescription>
                    인터뷰, 설문, 로그 등 리서치 결과를 기록하세요.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">제목</label>
                    <Input placeholder="증거의 제목을 입력하세요" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">유형</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="유형 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="note">노트</SelectItem>
                          <SelectItem value="file">파일</SelectItem>
                          <SelectItem value="link">링크</SelectItem>
                          <SelectItem value="image">이미지</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">출처</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="출처 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="interview">인터뷰</SelectItem>
                          <SelectItem value="survey">설문</SelectItem>
                          <SelectItem value="log">로그/데이터</SelectItem>
                          <SelectItem value="competitor">경쟁사</SelectItem>
                          <SelectItem value="other">기타</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">내용</label>
                    <Textarea
                      placeholder="증거의 상세 내용을 입력하세요..."
                      className="min-h-[150px]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">태그</label>
                    <Input placeholder="태그를 쉼표로 구분하여 입력" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">신뢰도</label>
                    <div className="flex items-center gap-4">
                      <Input type="number" min="0" max="100" defaultValue="80" className="w-24" />
                      <span className="text-sm text-muted-foreground">%</span>
                    </div>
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

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="evidences" className="gap-2">
              <FileText className="h-4 w-4" />
              증거 ({evidences.length})
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Lightbulb className="h-4 w-4" />
              인사이트 ({insights.length})
            </TabsTrigger>
          </TabsList>

          {/* Evidences Tab */}
          <TabsContent value="evidences">
            <div className="grid gap-4">
              {evidences.map((evidence, index) => {
                const Icon = typeIcons[evidence.type]
                return (
                  <Card
                    key={evidence.id}
                    glow
                    className={cn(
                      'cursor-pointer animate-fade-in',
                      `stagger-${index + 1}`
                    )}
                    style={{ animationFillMode: 'backwards' }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-lg mb-1">
                                {evidence.title}
                              </h3>
                              <div className="flex items-center gap-2 mb-3">
                                <Badge variant="secondary">
                                  {sourceTypeLabels[evidence.source_type]}
                                </Badge>
                                {evidence.persona && (
                                  <Badge variant="outline">{evidence.persona}</Badge>
                                )}
                                <span className="text-sm text-muted-foreground">
                                  {evidence.created_at}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                                <Star className="w-3 h-3 text-accent fill-accent" />
                                <span className="text-sm font-medium text-accent">
                                  {evidence.confidence}%
                                </span>
                              </div>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            {evidence.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                              {evidence.tags.map((tag) => (
                                <span key={tag} className="tag tag-primary">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <Button variant="ghost" size="sm" className="gap-1 text-primary">
                              인사이트로 변환 <ArrowRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights">
            <div className="grid gap-4">
              {insights.map((insight, index) => (
                <Card
                  key={insight.id}
                  glow
                  className={cn(
                    'cursor-pointer animate-fade-in',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-accent/10">
                        <Lightbulb className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                              <Star className="w-3 h-3 text-accent fill-accent" />
                              <span className="text-sm font-medium text-accent">
                                {insight.confidence}%
                              </span>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {insight.created_at}
                            </span>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                              관찰
                            </p>
                            <p className="text-sm">{insight.observation}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                              패턴
                            </p>
                            <p className="text-sm">{insight.pattern}</p>
                          </div>
                          <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                            <p className="text-xs font-medium text-accent uppercase tracking-wider mb-1">
                              인사이트
                            </p>
                            <p className="font-medium">{insight.insight}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                              시사점 (So What?)
                            </p>
                            <p className="text-sm text-muted-foreground">{insight.implication}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                          <div className="flex flex-wrap gap-2">
                            {insight.tags.map((tag) => (
                              <span key={tag} className="tag tag-accent">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="gap-1">
                              <ExternalLink className="w-4 h-4" />
                              증거 {insight.evidence_ids.length}개
                            </Button>
                            <Button variant="gradient" size="sm" className="gap-1">
                              <Lightbulb className="w-4 h-4" />
                              아이디어 생성
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

