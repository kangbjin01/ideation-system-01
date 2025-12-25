import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow-sm",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        success: "border-transparent bg-success/20 text-success",
        warning: "border-transparent bg-warning/20 text-warning",
        outline: "text-foreground",
        idea: "border-transparent bg-muted text-muted-foreground",
        discovery: "border-transparent bg-blue-500/20 text-blue-400",
        hypothesis: "border-transparent bg-purple-500/20 text-purple-400",
        scored: "border-transparent bg-indigo-500/20 text-indigo-400",
        selected: "border-transparent bg-cyan-500/20 text-cyan-400",
        experimenting: "border-transparent bg-yellow-500/20 text-yellow-400",
        validated: "border-transparent bg-green-500/20 text-green-400",
        rejected: "border-transparent bg-red-500/20 text-red-400",
        prd: "border-transparent bg-orange-500/20 text-orange-400",
        dev: "border-transparent bg-emerald-500/20 text-emerald-400",
        building: "border-transparent bg-blue-600/20 text-blue-300",
        shipped: "border-transparent bg-green-600/20 text-green-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

