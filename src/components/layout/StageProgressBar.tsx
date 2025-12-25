import { cn } from '@/lib/utils'
import { STAGES } from '@/types'
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip'
import { Check, Circle } from 'lucide-react'

interface StageProgressBarProps {
  currentStatus?: string
  className?: string
}

export function StageProgressBar({ currentStatus = 'Idea', className }: StageProgressBarProps) {
  const currentIndex = STAGES.findIndex(s => s.status === currentStatus)
  const progress = currentIndex >= 0 ? ((currentIndex + 1) / STAGES.length) * 100 : 0

  return (
    <TooltipProvider>
      <div className={cn('w-full', className)}>
        <div className="relative">
          {/* Progress bar background */}
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Stage markers */}
          <div className="flex justify-between absolute -top-1.5 left-0 right-0">
            {STAGES.map((stage, index) => {
              const isPast = index < currentIndex
              const isCurrent = index === currentIndex
              const isFuture = index > currentIndex

              return (
                <Tooltip key={stage.id}>
                  <TooltipTrigger asChild>
                    <button
                      className={cn(
                        'w-4 h-4 rounded-full transition-all duration-300 flex items-center justify-center',
                        isPast && 'bg-accent shadow-lg shadow-accent/30',
                        isCurrent && 'bg-primary shadow-lg shadow-primary/50 ring-4 ring-primary/20 scale-125',
                        isFuture && 'bg-muted border-2 border-muted-foreground/30'
                      )}
                    >
                      {isPast && <Check className="w-2.5 h-2.5 text-accent-foreground" />}
                      {isCurrent && <Circle className="w-2 h-2 text-primary-foreground fill-current" />}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    className={cn(
                      'px-3 py-2',
                      isCurrent && 'border-primary bg-primary/10'
                    )}
                  >
                    <div className="text-center">
                      <p className={cn(
                        'font-semibold text-sm',
                        isCurrent && 'text-primary'
                      )}>
                        {stage.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {stage.description}
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>

        {/* Current stage label */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="text-xs text-muted-foreground">현재 단계:</span>
          <span className="text-sm font-semibold text-primary">
            {STAGES[currentIndex]?.name || '시작 전'}
          </span>
          <span className="text-xs text-muted-foreground">
            ({currentIndex + 1}/{STAGES.length})
          </span>
        </div>
      </div>
    </TooltipProvider>
  )
}

