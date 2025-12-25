import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  Home,
  FolderKanban,
  Search,
  Lightbulb,
  GitBranch,
  BarChart3,
  FlaskConical,
  FileText,
  Code2,
  BookTemplate,
  Settings,
  ChevronLeft,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { useAppStore } from '@/stores/appStore'

const navItems = [
  { name: '홈', href: '/', icon: Home },
  { name: '프로젝트', href: '/projects', icon: FolderKanban },
  { name: '리서치', href: '/research', icon: Search },
  { name: '아이디어', href: '/ideas', icon: Lightbulb },
  { name: '마인드맵', href: '/mindmap', icon: GitBranch },
  { name: '스코어링', href: '/scoring', icon: BarChart3 },
  { name: '실험', href: '/experiments', icon: FlaskConical },
  { name: 'PRD', href: '/prd', icon: FileText },
  { name: 'Dev Handoff', href: '/handoff', icon: Code2 },
  { name: '템플릿', href: '/templates', icon: BookTemplate },
]

export function Sidebar() {
  const location = useLocation()
  const { sidebarOpen, setSidebarOpen } = useAppStore()

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-screen flex flex-col transition-all duration-300 ease-out',
          'border-r border-border/50 bg-sidebar glass-strong',
          sidebarOpen ? 'w-64' : 'w-[72px]'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center h-16 px-4 border-b border-border/50',
          sidebarOpen ? 'justify-between' : 'justify-center'
        )}>
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            {sidebarOpen && (
              <span className="font-bold text-lg gradient-text animate-fade-in">
                IdeationOps
              </span>
            )}
          </Link>
          {sidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-accent/10"
              onClick={() => setSidebarOpen(false)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.href
            const Icon = item.icon

            const navLink = (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                  'hover:bg-accent/10 group',
                  isActive && 'bg-primary/10 text-primary border border-primary/20',
                  !isActive && 'text-muted-foreground hover:text-foreground',
                  `stagger-${index + 1}`
                )}
                style={{ animationFillMode: 'backwards' }}
              >
                <Icon className={cn(
                  'w-5 h-5 flex-shrink-0 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-accent'
                )} />
                {sidebarOpen && (
                  <span className={cn(
                    'text-sm font-medium animate-fade-in',
                    isActive && 'text-primary'
                  )}>
                    {item.name}
                  </span>
                )}
              </Link>
            )

            if (!sidebarOpen) {
              return (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    {navLink}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.name}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return navLink
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-border/50">
          {!sidebarOpen ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-full hover:bg-accent/10"
                  onClick={() => setSidebarOpen(true)}
                >
                  <Settings className="h-5 w-5 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">설정</TooltipContent>
            </Tooltip>
          ) : (
            <Link
              to="/settings"
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                'hover:bg-accent/10 text-muted-foreground hover:text-foreground'
              )}
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm font-medium">설정</span>
            </Link>
          )}
        </div>
      </aside>
    </TooltipProvider>
  )
}

