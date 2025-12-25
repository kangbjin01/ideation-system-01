import { useCallback, useState } from 'react'
import { Header } from '@/components/layout'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
} from '@xyflow/react'
import type { Connection, Node, Edge, NodeProps } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  Plus,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize,
  Users,
  Target,
  Lightbulb,
  BarChart3,
  AlertCircle,
  FileText,
  X,
  Edit3,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Node type colors and icons
const nodeConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  problem: { color: 'from-red-500 to-rose-500', icon: AlertCircle, label: '문제' },
  persona: { color: 'from-blue-500 to-cyan-500', icon: Users, label: '페르소나' },
  need: { color: 'from-amber-500 to-yellow-500', icon: Target, label: '니즈' },
  insight: { color: 'from-purple-500 to-pink-500', icon: Lightbulb, label: '인사이트' },
  feature: { color: 'from-green-500 to-emerald-500', icon: FileText, label: '기능' },
  metric: { color: 'from-indigo-500 to-violet-500', icon: BarChart3, label: '지표' },
}

// Custom Node Component
function CustomNode({ data }: NodeProps) {
  const config = nodeConfig[data.type as string] || nodeConfig.problem
  const Icon = config.icon

  return (
    <div
      className={cn(
        'px-4 py-3 rounded-xl border-2 border-border bg-card shadow-xl min-w-[180px] max-w-[250px]',
        'hover:shadow-2xl transition-shadow cursor-pointer'
      )}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-primary !border-2 !border-background" />
      
      <div className="flex items-start gap-3">
        <div className={cn('p-2 rounded-lg bg-gradient-to-br', config.color)}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground mb-1">{config.label}</p>
          <p className="font-medium text-sm leading-tight">{data.label as string}</p>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-accent !border-2 !border-background" />
    </div>
  )
}

const nodeTypes = {
  custom: CustomNode,
}

// Initial nodes
const initialNodes: Node[] = [
  {
    id: '1',
    type: 'custom',
    position: { x: 400, y: 50 },
    data: { label: '아이디어 관리 분산', type: 'problem', content: '## 문제 정의\n\n사용자들이 아이디어 관리를 위해 여러 도구를 사용하고 있어:\n\n- 노션\n- 피그마\n- 엑셀\n- 슬랙\n\n이로 인해 **컨텍스트 스위칭** 비용이 발생하고 있음.' },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 150, y: 200 },
    data: { label: 'PM/Founder', type: 'persona', content: '## 페르소나\n\n- **역할**: PM 또는 스타트업 Founder\n- **목표**: 아이디어를 빠르게 검증하고 개발팀에 전달\n- **Pain Point**: 문서 작성에 너무 많은 시간 소요' },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 650, y: 200 },
    data: { label: 'Designer', type: 'persona', content: '## 페르소나\n\n- **역할**: UX/UI 디자이너\n- **목표**: 사용자 리서치 결과를 디자인에 반영\n- **Pain Point**: 리서치 결과와 디자인 결정의 연결이 어려움' },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 100, y: 380 },
    data: { label: '빠른 아이디어 캡처', type: 'need', content: '## 니즈\n\n언제 어디서든 아이디어를 빠르게 기록하고 싶음.\n\n### 구체적 니즈\n1. 모바일에서 음성으로 기록\n2. 웹에서 빠른 입력\n3. 자동 분류 및 태깅' },
  },
  {
    id: '5',
    type: 'custom',
    position: { x: 400, y: 380 },
    data: { label: '증거 기반 의사결정', type: 'need', content: '## 니즈\n\n모든 결정에 데이터/증거를 연결하고 싶음.\n\n> "왜 이 기능을 만들었는지" 근거가 남아야 함' },
  },
  {
    id: '6',
    type: 'custom',
    position: { x: 700, y: 380 },
    data: { label: '협업 투명성', type: 'need', content: '## 니즈\n\n팀원 모두가 현재 진행 상황을 파악할 수 있어야 함.\n\n### 세부사항\n- 실시간 상태 공유\n- 의사결정 로그\n- 히스토리 추적' },
  },
  {
    id: '7',
    type: 'custom',
    position: { x: 250, y: 550 },
    data: { label: '올인원 플랫폼 수요', type: 'insight', content: '## 인사이트\n\n**67%의 사용자**가 3개 이상의 도구를 사용 중.\n\n→ 통합 플랫폼에 대한 강한 수요가 있음.\n\n### 시사점\n올인원 아이디어 운영 플랫폼으로 차별화 가능' },
  },
  {
    id: '8',
    type: 'custom',
    position: { x: 550, y: 550 },
    data: { label: 'Discovery 단계 블루오션', type: 'insight', content: '## 인사이트\n\n경쟁사들은 **이슈 트래킹**에 집중.\n\n아이디어 → 검증 → PRD 단계의 도구가 부재.\n\n### 기회\nDiscovery 단계에 집중한 도구가 블루오션' },
  },
  {
    id: '9',
    type: 'custom',
    position: { x: 150, y: 720 },
    data: { label: 'AI 자동 요약', type: 'feature', content: '## 기능\n\n인터뷰 노트를 AI로 자동 요약.\n\n```\n입력: 긴 인터뷰 노트\n출력: 핵심 인사이트 3-5개\n```\n\n### 예상 효과\n- 분석 시간 70% 절감\n- 일관된 포맷' },
  },
  {
    id: '10',
    type: 'custom',
    position: { x: 400, y: 720 },
    data: { label: 'PRD 자동 생성', type: 'feature', content: '## 기능\n\n검증된 아이디어로 PRD 초안 자동 생성.\n\n### 포함 항목\n- 문제 정의\n- 타겟 사용자\n- 핵심 기능\n- 성공 지표' },
  },
  {
    id: '11',
    type: 'custom',
    position: { x: 650, y: 720 },
    data: { label: '실험 대시보드', type: 'feature', content: '## 기능\n\n실험 설계, 실행, 결과 분석을 한 곳에서.\n\n### 주요 기능\n1. 가설 등록\n2. 실험 템플릿\n3. 결과 리포트' },
  },
  {
    id: '12',
    type: 'custom',
    position: { x: 400, y: 890 },
    data: { label: 'DAU / 활성화율', type: 'metric', content: '## 핵심 지표\n\n### 주요 KPI\n\n| 지표 | 목표 |\n|------|------|\n| DAU | 1,000 |\n| 주간 활성화율 | 40% |\n| PRD 생성률 | 30% |\n\n### 측정 방법\nMixpanel 연동으로 자동 추적' },
  },
]

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3', animated: true },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e2-5', source: '2', target: '5' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e3-6', source: '3', target: '6' },
  { id: 'e4-7', source: '4', target: '7' },
  { id: 'e5-7', source: '5', target: '7' },
  { id: 'e5-8', source: '5', target: '8' },
  { id: 'e6-8', source: '6', target: '8' },
  { id: 'e7-9', source: '7', target: '9' },
  { id: 'e7-10', source: '7', target: '10' },
  { id: 'e8-10', source: '8', target: '10' },
  { id: 'e8-11', source: '8', target: '11' },
  { id: 'e9-12', source: '9', target: '12' },
  { id: 'e10-12', source: '10', target: '12' },
  { id: 'e11-12', source: '11', target: '12' },
]

export function Mindmap() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header title="마인드맵" currentStatus="Discovery" />

      {/* Toolbar */}
      <div className="px-6 py-3 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            노드 추가
          </Button>
          <div className="flex items-center gap-1">
            {Object.entries(nodeConfig).map(([type, config]) => (
              <Badge
                key={type}
                variant="outline"
                className={cn(
                  'cursor-pointer transition-all hover:scale-105',
                  'bg-gradient-to-r bg-clip-text text-transparent',
                  config.color
                )}
              >
                {config.label}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Maximize className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            내보내기
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex">
        {/* Mindmap canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-background"
          >
            <Controls />
            <MiniMap
              nodeColor={(node) => {
                const type = node.data?.type as string
                return type === 'problem' ? '#ef4444' :
                       type === 'persona' ? '#3b82f6' :
                       type === 'need' ? '#f59e0b' :
                       type === 'insight' ? '#a855f7' :
                       type === 'feature' ? '#22c55e' :
                       type === 'metric' ? '#6366f1' : '#6b7280'
              }}
              maskColor="hsl(var(--background) / 0.8)"
              className="!bg-card !border-border"
            />
            <Background gap={16} size={1} color="hsl(var(--border) / 0.3)" />
          </ReactFlow>
        </div>

        {/* Detail Panel */}
        {selectedNode && (
          <div className="w-[400px] border-l border-border bg-card/50 backdrop-blur overflow-y-auto animate-slide-in">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                {(() => {
                  const config = nodeConfig[selectedNode.data.type as string]
                  const Icon = config?.icon || AlertCircle
                  return (
                    <div className={cn('p-2 rounded-lg bg-gradient-to-br', config?.color)}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  )
                })()}
                <div>
                  <p className="font-semibold">{selectedNode.data.label as string}</p>
                  <p className="text-xs text-muted-foreground">
                    {nodeConfig[selectedNode.data.type as string]?.label}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => setIsEditing(!isEditing)}>
                  <Edit3 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setSelectedNode(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="p-4">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">제목</label>
                    <Input defaultValue={selectedNode.data.label as string} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">내용 (마크다운)</label>
                    <Textarea
                      defaultValue={selectedNode.data.content as string}
                      className="min-h-[300px] font-mono text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
                      취소
                    </Button>
                    <Button variant="gradient" className="flex-1">
                      저장
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="prose prose-sm prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {selectedNode.data.content as string}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Node Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>새 노드 추가</DialogTitle>
            <DialogDescription>
              마인드맵에 새로운 노드를 추가합니다.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-2 block">노드 유형</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="유형 선택" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(nodeConfig).map(([type, config]) => (
                    <SelectItem key={type} value={type}>
                      <div className="flex items-center gap-2">
                        <config.icon className="w-4 h-4" />
                        {config.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">제목</label>
              <Input placeholder="노드 제목" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">내용 (마크다운)</label>
              <Textarea
                placeholder="## 제목&#10;&#10;내용을 마크다운으로 작성하세요."
                className="min-h-[150px] font-mono text-sm"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              취소
            </Button>
            <Button variant="gradient">추가</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

