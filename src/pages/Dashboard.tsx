import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Lightbulb,
  TrendingUp,
  FlaskConical,
  FileText,
  ArrowRight,
  Sparkles,
  Target,
  Users,
  Calendar,
  Activity,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  {
    title: '활성 아이디어',
    value: '12',
    change: '+3',
    changeType: 'positive',
    icon: Lightbulb,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: '진행 중 실험',
    value: '4',
    change: '+1',
    changeType: 'positive',
    icon: FlaskConical,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'PRD 작성 중',
    value: '2',
    change: '0',
    changeType: 'neutral',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: '검증 완료율',
    value: '67%',
    change: '+12%',
    changeType: 'positive',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
  },
]

const recentIdeas = [
  { id: 1, title: 'AI 기반 자동 요약 기능', status: 'Experimenting', score: 85, daysAgo: 2 },
  { id: 2, title: '팀 협업 대시보드', status: 'Validated', score: 92, daysAgo: 3 },
  { id: 3, title: '모바일 앱 MVP', status: 'Hypothesis', score: 78, daysAgo: 5 },
  { id: 4, title: '소셜 로그인 통합', status: 'PRD Draft', score: 88, daysAgo: 1 },
]

const upcomingTasks = [
  { id: 1, title: 'A/B 테스트 결과 분석', dueDate: '오늘', priority: 'high' },
  { id: 2, title: 'PRD 팀 리뷰 미팅', dueDate: '내일', priority: 'medium' },
  { id: 3, title: '사용자 인터뷰 정리', dueDate: '이번 주', priority: 'low' },
]

const getStatusBadge = (status: string) => {
  const variants: Record<string, string> = {
    'Experimenting': 'experimenting',
    'Validated': 'validated',
    'Hypothesis': 'hypothesis',
    'PRD Draft': 'prd',
  }
  return variants[status] || 'default'
}

export function Dashboard() {
  return (
    <div className="min-h-screen">
      <Header title="대시보드" showStageBar={false} />

      <div className="p-6 space-y-6 animate-fade-in">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-card to-accent/20 border border-border p-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl -translate-y-32 translate-x-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-accent/30 to-transparent rounded-full blur-3xl translate-y-32 -translate-x-32" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-accent" />
                <span className="text-sm text-accent font-medium">Good Morning!</span>
              </div>
              <h2 className="text-3xl font-bold mb-2">
                오늘도 <span className="gradient-text">멋진 아이디어</span>를 만들어볼까요?
              </h2>
              <p className="text-muted-foreground max-w-xl">
                현재 12개의 활성 아이디어가 있고, 4개의 실험이 진행 중입니다.
                새로운 인사이트를 발견하고 검증해보세요.
              </p>
              <div className="flex gap-3 mt-4">
                <Button variant="gradient" className="gap-2">
                  <Lightbulb className="w-4 h-4" />
                  새 아이디어 등록
                </Button>
                <Button variant="outline" className="gap-2">
                  <Target className="w-4 h-4" />
                  이번 주 목표 확인
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="w-48 h-48 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 animate-pulse" />
                <div className="absolute inset-4 bg-gradient-to-br from-primary to-accent rounded-full opacity-40" />
                <div className="absolute inset-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Activity className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card
              key={stat.title}
              glow
              className={cn(
                'overflow-hidden animate-fade-in',
                `stagger-${index + 1}`
              )}
              style={{ animationFillMode: 'backwards' }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className={cn(
                        'text-xs font-medium',
                        stat.changeType === 'positive' && 'text-success',
                        stat.changeType === 'negative' && 'text-destructive',
                        stat.changeType === 'neutral' && 'text-muted-foreground'
                      )}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-muted-foreground">이번 주</span>
                    </div>
                  </div>
                  <div className={cn(
                    'p-3 rounded-xl bg-gradient-to-br',
                    stat.color
                  )}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Ideas */}
          <Card glow className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  최근 아이디어
                </CardTitle>
                <CardDescription>최근 활동 중인 아이디어들</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="gap-1">
                전체 보기 <ArrowRight className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentIdeas.map((idea) => (
                  <div
                    key={idea.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Lightbulb className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium group-hover:text-primary transition-colors">
                          {idea.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {idea.daysAgo}일 전 업데이트
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-medium">{idea.score}점</p>
                        <Progress value={idea.score} className="w-20 h-1.5" />
                      </div>
                      <Badge variant={getStatusBadge(idea.status) as any}>
                        {idea.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card glow>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                다가오는 할 일
              </CardTitle>
              <CardDescription>이번 주 주요 태스크</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className={cn(
                      'w-2 h-2 rounded-full',
                      task.priority === 'high' && 'bg-destructive',
                      task.priority === 'medium' && 'bg-warning',
                      task.priority === 'low' && 'bg-success'
                    )} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4 gap-2">
                <Users className="w-4 h-4" />
                팀 캘린더 보기
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="group cursor-pointer hover:border-primary/50 transition-colors">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold group-hover:text-primary transition-colors">
                  PRD 작성하기
                </p>
                <p className="text-sm text-muted-foreground">
                  검증된 아이디어로 PRD 생성
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="group cursor-pointer hover:border-accent/50 transition-colors">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                <FlaskConical className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold group-hover:text-accent transition-colors">
                  실험 설계하기
                </p>
                <p className="text-sm text-muted-foreground">
                  가설 검증을 위한 실험 세팅
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="group cursor-pointer hover:border-success/50 transition-colors">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-success/10 group-hover:bg-success/20 transition-colors">
                <Target className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="font-semibold group-hover:text-success transition-colors">
                  인사이트 정리
                </p>
                <p className="text-sm text-muted-foreground">
                  리서치 결과를 인사이트로 변환
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

