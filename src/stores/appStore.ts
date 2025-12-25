import { create } from 'zustand'
import type { Project, Evidence, Insight, Idea, Score, Decision, Experiment, PRD, UserStory, MindmapNode } from '@/types'

interface AppState {
  // Current selections
  currentProjectId: string | null
  setCurrentProjectId: (id: string | null) => void

  // Projects
  projects: Project[]
  setProjects: (projects: Project[]) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void

  // Evidences
  evidences: Evidence[]
  setEvidences: (evidences: Evidence[]) => void
  addEvidence: (evidence: Evidence) => void
  updateEvidence: (id: string, updates: Partial<Evidence>) => void
  deleteEvidence: (id: string) => void

  // Insights
  insights: Insight[]
  setInsights: (insights: Insight[]) => void
  addInsight: (insight: Insight) => void
  updateInsight: (id: string, updates: Partial<Insight>) => void
  deleteInsight: (id: string) => void

  // Ideas
  ideas: Idea[]
  setIdeas: (ideas: Idea[]) => void
  addIdea: (idea: Idea) => void
  updateIdea: (id: string, updates: Partial<Idea>) => void
  deleteIdea: (id: string) => void

  // Scores
  scores: Score[]
  setScores: (scores: Score[]) => void
  addScore: (score: Score) => void
  updateScore: (id: string, updates: Partial<Score>) => void

  // Decisions
  decisions: Decision[]
  setDecisions: (decisions: Decision[]) => void
  addDecision: (decision: Decision) => void

  // Experiments
  experiments: Experiment[]
  setExperiments: (experiments: Experiment[]) => void
  addExperiment: (experiment: Experiment) => void
  updateExperiment: (id: string, updates: Partial<Experiment>) => void

  // PRDs
  prds: PRD[]
  setPRDs: (prds: PRD[]) => void
  addPRD: (prd: PRD) => void
  updatePRD: (id: string, updates: Partial<PRD>) => void

  // User Stories
  userStories: UserStory[]
  setUserStories: (stories: UserStory[]) => void
  addUserStory: (story: UserStory) => void
  updateUserStory: (id: string, updates: Partial<UserStory>) => void
  deleteUserStory: (id: string) => void

  // Mindmap
  mindmapNodes: MindmapNode[]
  setMindmapNodes: (nodes: MindmapNode[]) => void
  addMindmapNode: (node: MindmapNode) => void
  updateMindmapNode: (id: string, updates: Partial<MindmapNode>) => void
  deleteMindmapNode: (id: string) => void

  // UI State
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  selectedIdeaId: string | null
  setSelectedIdeaId: (id: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Current selections
  currentProjectId: null,
  setCurrentProjectId: (id) => set({ currentProjectId: id }),

  // Projects
  projects: [],
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
  })),

  // Evidences
  evidences: [],
  setEvidences: (evidences) => set({ evidences }),
  addEvidence: (evidence) => set((state) => ({ evidences: [...state.evidences, evidence] })),
  updateEvidence: (id, updates) => set((state) => ({
    evidences: state.evidences.map((e) => (e.id === id ? { ...e, ...updates } : e)),
  })),
  deleteEvidence: (id) => set((state) => ({
    evidences: state.evidences.filter((e) => e.id !== id),
  })),

  // Insights
  insights: [],
  setInsights: (insights) => set({ insights }),
  addInsight: (insight) => set((state) => ({ insights: [...state.insights, insight] })),
  updateInsight: (id, updates) => set((state) => ({
    insights: state.insights.map((i) => (i.id === id ? { ...i, ...updates } : i)),
  })),
  deleteInsight: (id) => set((state) => ({
    insights: state.insights.filter((i) => i.id !== id),
  })),

  // Ideas
  ideas: [],
  setIdeas: (ideas) => set({ ideas }),
  addIdea: (idea) => set((state) => ({ ideas: [...state.ideas, idea] })),
  updateIdea: (id, updates) => set((state) => ({
    ideas: state.ideas.map((i) => (i.id === id ? { ...i, ...updates } : i)),
  })),
  deleteIdea: (id) => set((state) => ({
    ideas: state.ideas.filter((i) => i.id !== id),
  })),

  // Scores
  scores: [],
  setScores: (scores) => set({ scores }),
  addScore: (score) => set((state) => ({ scores: [...state.scores, score] })),
  updateScore: (id, updates) => set((state) => ({
    scores: state.scores.map((s) => (s.id === id ? { ...s, ...updates } : s)),
  })),

  // Decisions
  decisions: [],
  setDecisions: (decisions) => set({ decisions }),
  addDecision: (decision) => set((state) => ({ decisions: [...state.decisions, decision] })),

  // Experiments
  experiments: [],
  setExperiments: (experiments) => set({ experiments }),
  addExperiment: (experiment) => set((state) => ({ experiments: [...state.experiments, experiment] })),
  updateExperiment: (id, updates) => set((state) => ({
    experiments: state.experiments.map((e) => (e.id === id ? { ...e, ...updates } : e)),
  })),

  // PRDs
  prds: [],
  setPRDs: (prds) => set({ prds }),
  addPRD: (prd) => set((state) => ({ prds: [...state.prds, prd] })),
  updatePRD: (id, updates) => set((state) => ({
    prds: state.prds.map((p) => (p.id === id ? { ...p, ...updates } : p)),
  })),

  // User Stories
  userStories: [],
  setUserStories: (stories) => set({ userStories: stories }),
  addUserStory: (story) => set((state) => ({ userStories: [...state.userStories, story] })),
  updateUserStory: (id, updates) => set((state) => ({
    userStories: state.userStories.map((s) => (s.id === id ? { ...s, ...updates } : s)),
  })),
  deleteUserStory: (id) => set((state) => ({
    userStories: state.userStories.filter((s) => s.id !== id),
  })),

  // Mindmap
  mindmapNodes: [],
  setMindmapNodes: (nodes) => set({ mindmapNodes: nodes }),
  addMindmapNode: (node) => set((state) => ({ mindmapNodes: [...state.mindmapNodes, node] })),
  updateMindmapNode: (id, updates) => set((state) => ({
    mindmapNodes: state.mindmapNodes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
  })),
  deleteMindmapNode: (id) => set((state) => ({
    mindmapNodes: state.mindmapNodes.filter((n) => n.id !== id),
  })),

  // UI State
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  selectedIdeaId: null,
  setSelectedIdeaId: (id) => set({ selectedIdeaId: id }),
}))

