import { Bell, Search, Plus, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { StageProgressBar } from './StageProgressBar'
import { useAppStore } from '@/stores/appStore'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface HeaderProps {
  title?: string
  showStageBar?: boolean
  currentStatus?: string
}

export function Header({ title, showStageBar = true, currentStatus = 'Idea' }: HeaderProps) {
  const { sidebarOpen, setSidebarOpen } = useAppStore()

  return (
    <header className={cn(
      'sticky top-0 z-30 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl',
      'transition-all duration-300'
    )}>
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left section */}
        <div className="flex items-center gap-4">
          {!sidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              className="hover:bg-accent/10"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          {title && (
            <h1 className="text-xl font-bold gradient-text">{title}</h1>
          )}
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-xl mx-8">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder="아이디어, 인사이트, PRD 검색..."
              className="w-full pl-10 bg-muted/50 border-transparent focus:bg-card focus:border-primary/30"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <Button variant="gradient" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            새 아이디어
          </Button>

          <Button variant="ghost" size="icon" className="relative hover:bg-accent/10">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-destructive animate-pulse" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="/avatar.png" alt="User" />
                  <AvatarFallback className="text-sm font-semibold">PM</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">Product Manager</p>
                  <p className="text-xs text-muted-foreground">pm@startup.io</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>프로필</DropdownMenuItem>
              <DropdownMenuItem>팀 설정</DropdownMenuItem>
              <DropdownMenuItem>워크스페이스</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">로그아웃</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stage Progress Bar */}
      {showStageBar && (
        <div className="px-6 pb-4">
          <StageProgressBar currentStatus={currentStatus} />
        </div>
      )}
    </header>
  )
}

