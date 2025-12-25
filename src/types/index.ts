export type IdeaStatus = 
  | 'Idea' 
  | 'Discovery' 
  | 'Hypothesis' 
  | 'Scored' 
  | 'Selected'
  | 'Experimenting' 
  | 'Validated' 
  | 'Rejected' 
  | 'PRD Draft'
  | 'Ready for Dev' 
  | 'Building' 
  | 'Shipped' 
  | 'Learnings Logged'

export type EvidenceType = 'note' | 'file' | 'link' | 'image'
export type SourceType = 'interview' | 'survey' | 'log' | 'competitor' | 'other'
export type ScoringFramework = 'ICE' | 'RICE' | 'WSJF'
export type DecisionType = 'accepted' | 'deferred' | 'rejected'
export type ExperimentStatus = 'planned' | 'running' | 'completed'
export type ExperimentResult = 'validated' | 'rejected'
export type PRDStatus = 'draft' | 'review' | 'approved'
export type StoryPriority = 'must' | 'should' | 'could' | 'wont'
export type NodeType = 'problem' | 'persona' | 'need' | 'insight' | 'feature' | 'metric'

export interface Workspace {
  id: string
  name: string
  description: string | null
  created_at: string
  updated_at: string
  owner_id: string
}

export interface Project {
  id: string
  workspace_id: string
  name: string
  description: string | null
  target_industry: string | null
  target_customer: string | null
  success_metrics: Record<string, any> | null
  current_stage: string
  created_at: string
  updated_at: string
}

export interface Evidence {
  id: string
  project_id: string
  title: string
  content: string | null
  type: EvidenceType
  source: string | null
  source_type: SourceType | null
  url: string | null
  file_path: string | null
  tags: string[]
  persona: string | null
  confidence: number
  created_at: string
  updated_at: string
  created_by: string
}

export interface Insight {
  id: string
  project_id: string
  observation: string
  pattern: string | null
  insight: string
  implication: string | null
  confidence: number
  evidence_ids: string[]
  tags: string[]
  created_at: string
  updated_at: string
  created_by: string
}

export interface Idea {
  id: string
  project_id: string
  title: string
  problem: string | null
  target: string | null
  value_proposition: string | null
  solution_overview: string | null
  status: IdeaStatus
  priority: number
  tags: string[]
  assignee_id: string | null
  insight_ids: string[]
  evidence_ids: string[]
  hypotheses: Hypothesis[] | null
  risks: Risk[] | null
  jtbd: string | null
  pain_points: string | null
  alternatives: string | null
  differentiators: string | null
  mvp_scope: string | null
  created_at: string
  updated_at: string
  created_by: string
}

export interface Hypothesis {
  id: string
  statement: string
  validated: boolean | null
}

export interface Risk {
  id: string
  type: 'market' | 'technology' | 'operational'
  description: string
  severity: 'low' | 'medium' | 'high'
  mitigation: string | null
}

export interface Score {
  id: string
  idea_id: string
  framework: ScoringFramework
  scores: ICEScore | RICEScore | WSJFScore
  rationales: Record<string, string> | null
  total_score: number
  created_at: string
  updated_at: string
  created_by: string
}

export interface ICEScore {
  impact: number
  confidence: number
  ease: number
}

export interface RICEScore {
  reach: number
  impact: number
  confidence: number
  effort: number
}

export interface WSJFScore {
  business_value: number
  time_criticality: number
  risk_reduction: number
  job_size: number
}

export interface Decision {
  id: string
  idea_id: string
  decision: DecisionType
  reason: string
  assumptions: string | null
  objections: string | null
  review_conditions: string | null
  participants: string[]
  created_at: string
  created_by: string
}

export interface Experiment {
  id: string
  idea_id: string
  hypothesis: string
  method: string
  target_audience: string | null
  duration: string | null
  metrics: ExperimentMetric[] | null
  success_criteria: string | null
  status: ExperimentStatus
  result: ExperimentResult | null
  result_data: Record<string, any> | null
  conclusion: string | null
  next_actions: string | null
  external_url: string | null
  created_at: string
  updated_at: string
  created_by: string
}

export interface ExperimentMetric {
  name: string
  target: string
  actual?: string
}

export interface PRD {
  id: string
  idea_id: string
  title: string
  content: string
  version: number
  status: PRDStatus
  created_at: string
  updated_at: string
  created_by: string
}

export interface UserStory {
  id: string
  prd_id: string
  title: string
  as_a: string
  i_want: string
  so_that: string
  acceptance_criteria: AcceptanceCriteria[]
  priority: StoryPriority
  story_points: number | null
  created_at: string
  updated_at: string
}

export interface AcceptanceCriteria {
  id: string
  given: string
  when: string
  then: string
}

export interface MindmapNode {
  id: string
  project_id: string
  type: NodeType
  label: string
  content: string | null
  position_x: number
  position_y: number
  parent_id: string | null
  linked_item_id: string | null
  linked_item_type: string | null
  created_at: string
  updated_at: string
}

export interface MindmapEdge {
  id: string
  source: string
  target: string
}

// Navigation & UI types
export interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: number
}

export interface Stage {
  id: string
  name: string
  status: IdeaStatus
  description: string
}

export const STAGES: Stage[] = [
  { id: '1', name: '아이디어', status: 'Idea', description: '초기 아이디어 수집' },
  { id: '2', name: '디스커버리', status: 'Discovery', description: '문제 발굴 및 리서치' },
  { id: '3', name: '가설', status: 'Hypothesis', description: '가설 수립' },
  { id: '4', name: '스코어링', status: 'Scored', description: '우선순위 평가' },
  { id: '5', name: '선택', status: 'Selected', description: '실행 결정' },
  { id: '6', name: '실험', status: 'Experimenting', description: '검증 실험' },
  { id: '7', name: '검증', status: 'Validated', description: '결과 확인' },
  { id: '8', name: 'PRD', status: 'PRD Draft', description: 'PRD 작성' },
  { id: '9', name: '개발준비', status: 'Ready for Dev', description: '핸드오프' },
  { id: '10', name: '빌딩', status: 'Building', description: '개발 진행' },
  { id: '11', name: '출시', status: 'Shipped', description: '배포 완료' },
  { id: '12', name: '학습', status: 'Learnings Logged', description: '회고 기록' },
]

