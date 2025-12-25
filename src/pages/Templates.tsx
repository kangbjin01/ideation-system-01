import { Header } from '@/components/layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Search,
  Plus,
  FileText,
  FlaskConical,
  Lightbulb,
  Download,
  Star,
  Copy,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const prdTemplates = [
  {
    id: '1',
    name: '기본 PRD 템플릿',
    description: '개요, 유저스토리, 요구사항, 지표를 포함한 표준 템플릿',
    category: 'PRD',
    stars: 156,
    downloads: 1240,
  },
  {
    id: '2',
    name: 'B2B SaaS PRD',
    description: 'B2B 제품에 특화된 PRD 템플릿. 엔터프라이즈 요구사항 포함',
    category: 'PRD',
    stars: 89,
    downloads: 567,
  },
  {
    id: '3',
    name: '모바일 앱 PRD',
    description: '모바일 앱 개발을 위한 PRD. UI/UX 가이드라인 포함',
    category: 'PRD',
    stars: 124,
    downloads: 892,
  },
]

const experimentTemplates = [
  {
    id: '1',
    name: '랜딩 페이지 테스트',
    description: '가치 제안 검증을 위한 랜딩 페이지 실험 템플릿',
    category: '실험',
    stars: 78,
    downloads: 456,
  },
  {
    id: '2',
    name: '가격 민감도 테스트',
    description: '적정 가격대를 찾기 위한 반 게넨 분석 템플릿',
    category: '실험',
    stars: 45,
    downloads: 234,
  },
  {
    id: '3',
    name: 'A/B 테스트 설계',
    description: '기능 변경의 효과를 측정하기 위한 A/B 테스트 템플릿',
    category: '실험',
    stars: 92,
    downloads: 678,
  },
]

const ideaTemplates = [
  {
    id: '1',
    name: '문제-솔루션 캔버스',
    description: '문제 정의와 솔루션 아이데이션을 위한 캔버스',
    category: '아이디어',
    stars: 156,
    downloads: 1890,
  },
  {
    id: '2',
    name: 'JTBD 프레임워크',
    description: 'Jobs-to-be-done 관점의 아이디어 정리 템플릿',
    category: '아이디어',
    stars: 112,
    downloads: 945,
  },
]

export function Templates() {
  return (
    <div className="min-h-screen">
      <Header title="템플릿" showStageBar={false} />

      <div className="p-6 animate-fade-in">
        {/* Search & Actions */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="템플릿 검색..." className="pl-10" />
          </div>
          <Button variant="gradient" className="gap-2">
            <Plus className="h-4 w-4" />
            템플릿 만들기
          </Button>
        </div>

        <Tabs defaultValue="prd">
          <TabsList>
            <TabsTrigger value="prd" className="gap-2">
              <FileText className="h-4 w-4" />
              PRD
            </TabsTrigger>
            <TabsTrigger value="experiment" className="gap-2">
              <FlaskConical className="h-4 w-4" />
              실험
            </TabsTrigger>
            <TabsTrigger value="idea" className="gap-2">
              <Lightbulb className="h-4 w-4" />
              아이디어
            </TabsTrigger>
          </TabsList>

          {/* PRD Templates */}
          <TabsContent value="prd">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {prdTemplates.map((template, index) => (
                <Card
                  key={template.id}
                  glow
                  className={cn(
                    'cursor-pointer group animate-fade-in',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {template.name}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {template.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          {template.downloads}
                        </span>
                      </div>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Copy className="w-4 h-4" />
                        사용
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Experiment Templates */}
          <TabsContent value="experiment">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {experimentTemplates.map((template, index) => (
                <Card
                  key={template.id}
                  glow
                  className={cn(
                    'cursor-pointer group animate-fade-in',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <FlaskConical className="w-5 h-5 text-accent" />
                      </div>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-accent transition-colors">
                      {template.name}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {template.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          {template.downloads}
                        </span>
                      </div>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Copy className="w-4 h-4" />
                        사용
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Idea Templates */}
          <TabsContent value="idea">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {ideaTemplates.map((template, index) => (
                <Card
                  key={template.id}
                  glow
                  className={cn(
                    'cursor-pointer group animate-fade-in',
                    `stagger-${index + 1}`
                  )}
                  style={{ animationFillMode: 'backwards' }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-lg bg-warning/10">
                        <Lightbulb className="w-5 h-5 text-warning" />
                      </div>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-warning transition-colors">
                      {template.name}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {template.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          {template.downloads}
                        </span>
                      </div>
                      <Button variant="outline" size="sm" className="gap-1">
                        <Copy className="w-4 h-4" />
                        사용
                      </Button>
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

