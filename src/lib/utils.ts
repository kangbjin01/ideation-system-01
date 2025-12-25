import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    'Idea': 'bg-muted text-muted-foreground',
    'Discovery': 'bg-blue-500/20 text-blue-400',
    'Hypothesis': 'bg-purple-500/20 text-purple-400',
    'Scored': 'bg-indigo-500/20 text-indigo-400',
    'Selected': 'bg-cyan-500/20 text-cyan-400',
    'Experimenting': 'bg-yellow-500/20 text-yellow-400',
    'Validated': 'bg-green-500/20 text-green-400',
    'Rejected': 'bg-red-500/20 text-red-400',
    'PRD Draft': 'bg-orange-500/20 text-orange-400',
    'Ready for Dev': 'bg-emerald-500/20 text-emerald-400',
    'Building': 'bg-blue-600/20 text-blue-300',
    'Shipped': 'bg-green-600/20 text-green-300',
    'Learnings Logged': 'bg-teal-500/20 text-teal-400',
  }
  return statusColors[status] || 'bg-muted text-muted-foreground'
}

export function getStageIndex(status: string): number {
  const stages = [
    'Idea', 'Discovery', 'Hypothesis', 'Scored', 'Selected',
    'Experimenting', 'Validated', 'Rejected', 'PRD Draft',
    'Ready for Dev', 'Building', 'Shipped', 'Learnings Logged'
  ]
  return stages.indexOf(status)
}

export function calculateProgress(status: string): number {
  const stages = [
    'Idea', 'Discovery', 'Hypothesis', 'Scored', 'Selected',
    'Experimenting', 'Validated', 'PRD Draft', 'Ready for Dev',
    'Building', 'Shipped', 'Learnings Logged'
  ]
  const index = stages.indexOf(status)
  if (index === -1) return 0
  return ((index + 1) / stages.length) * 100
}

