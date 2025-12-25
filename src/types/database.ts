export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      workspaces: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
          updated_at: string
          owner_id: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
          updated_at?: string
          owner_id: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
          updated_at?: string
          owner_id?: string
        }
      }
      projects: {
        Row: {
          id: string
          workspace_id: string
          name: string
          description: string | null
          target_industry: string | null
          target_customer: string | null
          success_metrics: Json | null
          current_stage: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          workspace_id: string
          name: string
          description?: string | null
          target_industry?: string | null
          target_customer?: string | null
          success_metrics?: Json | null
          current_stage?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          workspace_id?: string
          name?: string
          description?: string | null
          target_industry?: string | null
          target_customer?: string | null
          success_metrics?: Json | null
          current_stage?: string
          created_at?: string
          updated_at?: string
        }
      }
      evidences: {
        Row: {
          id: string
          project_id: string
          title: string
          content: string | null
          type: 'note' | 'file' | 'link' | 'image'
          source: string | null
          source_type: 'interview' | 'survey' | 'log' | 'competitor' | 'other' | null
          url: string | null
          file_path: string | null
          tags: string[]
          persona: string | null
          confidence: number
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          content?: string | null
          type: 'note' | 'file' | 'link' | 'image'
          source?: string | null
          source_type?: 'interview' | 'survey' | 'log' | 'competitor' | 'other' | null
          url?: string | null
          file_path?: string | null
          tags?: string[]
          persona?: string | null
          confidence?: number
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          content?: string | null
          type?: 'note' | 'file' | 'link' | 'image'
          source?: string | null
          source_type?: 'interview' | 'survey' | 'log' | 'competitor' | 'other' | null
          url?: string | null
          file_path?: string | null
          tags?: string[]
          persona?: string | null
          confidence?: number
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      insights: {
        Row: {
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
        Insert: {
          id?: string
          project_id: string
          observation: string
          pattern?: string | null
          insight: string
          implication?: string | null
          confidence?: number
          evidence_ids?: string[]
          tags?: string[]
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          project_id?: string
          observation?: string
          pattern?: string | null
          insight?: string
          implication?: string | null
          confidence?: number
          evidence_ids?: string[]
          tags?: string[]
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      ideas: {
        Row: {
          id: string
          project_id: string
          title: string
          problem: string | null
          target: string | null
          value_proposition: string | null
          solution_overview: string | null
          status: string
          priority: number
          tags: string[]
          assignee_id: string | null
          insight_ids: string[]
          evidence_ids: string[]
          hypotheses: Json | null
          risks: Json | null
          jtbd: string | null
          pain_points: string | null
          alternatives: string | null
          differentiators: string | null
          mvp_scope: string | null
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          problem?: string | null
          target?: string | null
          value_proposition?: string | null
          solution_overview?: string | null
          status?: string
          priority?: number
          tags?: string[]
          assignee_id?: string | null
          insight_ids?: string[]
          evidence_ids?: string[]
          hypotheses?: Json | null
          risks?: Json | null
          jtbd?: string | null
          pain_points?: string | null
          alternatives?: string | null
          differentiators?: string | null
          mvp_scope?: string | null
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          problem?: string | null
          target?: string | null
          value_proposition?: string | null
          solution_overview?: string | null
          status?: string
          priority?: number
          tags?: string[]
          assignee_id?: string | null
          insight_ids?: string[]
          evidence_ids?: string[]
          hypotheses?: Json | null
          risks?: Json | null
          jtbd?: string | null
          pain_points?: string | null
          alternatives?: string | null
          differentiators?: string | null
          mvp_scope?: string | null
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      scores: {
        Row: {
          id: string
          idea_id: string
          framework: 'ICE' | 'RICE' | 'WSJF'
          scores: Json
          rationales: Json | null
          total_score: number
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          idea_id: string
          framework: 'ICE' | 'RICE' | 'WSJF'
          scores: Json
          rationales?: Json | null
          total_score: number
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          idea_id?: string
          framework?: 'ICE' | 'RICE' | 'WSJF'
          scores?: Json
          rationales?: Json | null
          total_score?: number
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      decisions: {
        Row: {
          id: string
          idea_id: string
          decision: 'accepted' | 'deferred' | 'rejected'
          reason: string
          assumptions: string | null
          objections: string | null
          review_conditions: string | null
          participants: string[]
          created_at: string
          created_by: string
        }
        Insert: {
          id?: string
          idea_id: string
          decision: 'accepted' | 'deferred' | 'rejected'
          reason: string
          assumptions?: string | null
          objections?: string | null
          review_conditions?: string | null
          participants?: string[]
          created_at?: string
          created_by: string
        }
        Update: {
          id?: string
          idea_id?: string
          decision?: 'accepted' | 'deferred' | 'rejected'
          reason?: string
          assumptions?: string | null
          objections?: string | null
          review_conditions?: string | null
          participants?: string[]
          created_at?: string
          created_by?: string
        }
      }
      experiments: {
        Row: {
          id: string
          idea_id: string
          hypothesis: string
          method: string
          target_audience: string | null
          duration: string | null
          metrics: Json | null
          success_criteria: string | null
          status: 'planned' | 'running' | 'completed'
          result: 'validated' | 'rejected' | null
          result_data: Json | null
          conclusion: string | null
          next_actions: string | null
          external_url: string | null
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          idea_id: string
          hypothesis: string
          method: string
          target_audience?: string | null
          duration?: string | null
          metrics?: Json | null
          success_criteria?: string | null
          status?: 'planned' | 'running' | 'completed'
          result?: 'validated' | 'rejected' | null
          result_data?: Json | null
          conclusion?: string | null
          next_actions?: string | null
          external_url?: string | null
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          idea_id?: string
          hypothesis?: string
          method?: string
          target_audience?: string | null
          duration?: string | null
          metrics?: Json | null
          success_criteria?: string | null
          status?: 'planned' | 'running' | 'completed'
          result?: 'validated' | 'rejected' | null
          result_data?: Json | null
          conclusion?: string | null
          next_actions?: string | null
          external_url?: string | null
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      prds: {
        Row: {
          id: string
          idea_id: string
          title: string
          content: string
          version: number
          status: 'draft' | 'review' | 'approved'
          created_at: string
          updated_at: string
          created_by: string
        }
        Insert: {
          id?: string
          idea_id: string
          title: string
          content: string
          version?: number
          status?: 'draft' | 'review' | 'approved'
          created_at?: string
          updated_at?: string
          created_by: string
        }
        Update: {
          id?: string
          idea_id?: string
          title?: string
          content?: string
          version?: number
          status?: 'draft' | 'review' | 'approved'
          created_at?: string
          updated_at?: string
          created_by?: string
        }
      }
      user_stories: {
        Row: {
          id: string
          prd_id: string
          title: string
          as_a: string
          i_want: string
          so_that: string
          acceptance_criteria: Json
          priority: 'must' | 'should' | 'could' | 'wont'
          story_points: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          prd_id: string
          title: string
          as_a: string
          i_want: string
          so_that: string
          acceptance_criteria: Json
          priority?: 'must' | 'should' | 'could' | 'wont'
          story_points?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          prd_id?: string
          title?: string
          as_a?: string
          i_want?: string
          so_that?: string
          acceptance_criteria?: Json
          priority?: 'must' | 'should' | 'could' | 'wont'
          story_points?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      mindmap_nodes: {
        Row: {
          id: string
          project_id: string
          type: 'problem' | 'persona' | 'need' | 'insight' | 'feature' | 'metric'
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
        Insert: {
          id?: string
          project_id: string
          type: 'problem' | 'persona' | 'need' | 'insight' | 'feature' | 'metric'
          label: string
          content?: string | null
          position_x: number
          position_y: number
          parent_id?: string | null
          linked_item_id?: string | null
          linked_item_type?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          type?: 'problem' | 'persona' | 'need' | 'insight' | 'feature' | 'metric'
          label?: string
          content?: string | null
          position_x?: number
          position_y?: number
          parent_id?: string | null
          linked_item_id?: string | null
          linked_item_type?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

