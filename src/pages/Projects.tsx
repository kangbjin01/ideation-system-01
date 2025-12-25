import { useState } from 'react'
import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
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
  FolderKanban,
  Plus,
  Search,
  MoreHorizontal,
  Users,
  Lightbulb,
  FileText,
  Calendar,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { STAGES } from '@/types'

// Mock data
const projects = [
  {
    id: '1',
    name: 'IdeationOps MVP',
    description: '스타트업 아이디어 운영 SaaS - 증거 기반 아이디어에서 개발 핸드오프까지',
    target_industry: 'B2B SaaS',
    target_customer: '1-5인 스타트업 PM/Founder',
    current_stage: 'Experimenting',
    ideas_count: 12,
    prds_count: 2,
    team_size: 4,
    created_at: '2024-01-01',
    updated_at: '2024-01-17',
  },
  {
    id: '2',
    name: 'AI 리서치 어시스턴트',
    description: '사용자 리서치 자동화 및 인사이트 추출 도구',
    target_industry: 'HR Tech',
    target_customer: 'UX 리서처, PM',
    current_stage: 'Hypothesis',
    ideas_count: 5,
    prds_count: 0,
    team_size: 2,
    created_at: '2024-01-10',
    updated_at: '2024-01-15',
  },
]

export function Projects() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header title="프로젝트" showStageBar={false} />

      <div className="p-6 space-y-6 animate-fade-in">
        {/* Action Bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="프로젝트 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="gradient" className="gap-2">
                <Plus className="h-4 w-4" />
                새 프로젝트
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>새 프로젝트 생성</DialogTitle>
                <DialogDescription>
                  새로운 아이디어 프로젝트를 시작하세요.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">프로젝트명</label>
                  <Input placeholder="예: AI 기반 고객 서비스" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">설명</label>
                  <Textarea placeholder="프로젝트의 목표와 범위를 설명하세요" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">타겟 산업</label>
                    <Input placeholder="예: B2B SaaS" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">타겟 고객</label>
                    <Input placeholder="예: 스타트업 PM" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">템플릿</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['B2B SaaS', '커머스', '크리에이터'].map((template) => (
                      <div
                        key={template}
                        className="p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer text-center text-sm"
                      >
                        {template}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  취소
                </Button>
                <Button variant="gradient">생성</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const stageIndex = STAGES.findIndex(s => s.status === project.current_stage)
            const progress = ((stageIndex + 1) / STAGES.length) * 100

            return (
              <Card
                key={project.id}
                glow
                className={cn(
                  'cursor-pointer group animate-fade-in',
                  `stagger-${index + 1}`
                )}
                style={{ animationFillMode: 'backwards' }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                      <FolderKanban className="w-6 h-6 text-primary" />
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {project.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="outline">{project.target_industry}</Badge>
                    <Badge variant="secondary">{project.current_stage}</Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">진행도</span>
                      <span className="font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-sm">
                    <div className="p-2 rounded-lg bg-muted/30">
                      <Lightbulb className="w-4 h-4 mx-auto mb-1 text-primary" />
                      <p className="font-semibold">{project.ideas_count}</p>
                      <p className="text-xs text-muted-foreground">아이디어</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/30">
                      <FileText className="w-4 h-4 mx-auto mb-1 text-accent" />
                      <p className="font-semibold">{project.prds_count}</p>
                      <p className="text-xs text-muted-foreground">PRD</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/30">
                      <Users className="w-4 h-4 mx-auto mb-1 text-success" />
                      <p className="font-semibold">{project.team_size}</p>
                      <p className="text-xs text-muted-foreground">팀원</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {project.updated_at}
                    </span>
                    <Button variant="ghost" size="sm" className="gap-1 h-7 text-xs">
                      열기 <ArrowRight className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {/* Add Project Card */}
          <Card
            className="cursor-pointer border-dashed hover:border-primary/50 transition-colors flex items-center justify-center min-h-[300px]"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="font-medium">새 프로젝트 시작</p>
              <p className="text-sm text-muted-foreground">클릭하여 생성</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

