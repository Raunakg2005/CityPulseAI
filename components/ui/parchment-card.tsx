import * as React from "react"
import { cn } from "@/lib/utils"

const ParchmentCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground parchment-texture pirate-shadow p-6",
        className,
      )}
      {...props}
    />
  ),
)
ParchmentCard.displayName = "ParchmentCard"

const ParchmentCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  ),
)
ParchmentCardHeader.displayName = "ParchmentCardHeader"

const ParchmentCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-pirate text-2xl leading-none tracking-tight text-pirate-red", className)}
      {...props}
    />
  ),
)
ParchmentCardTitle.displayName = "ParchmentCardTitle"

const ParchmentCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
)
ParchmentCardDescription.displayName = "ParchmentCardDescription"

const ParchmentCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />,
)
ParchmentCardContent.displayName = "ParchmentCardContent"

const ParchmentCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
)
ParchmentCardFooter.displayName = "ParchmentCardFooter"

export {
  ParchmentCard,
  ParchmentCardHeader,
  ParchmentCardFooter,
  ParchmentCardTitle,
  ParchmentCardDescription,
  ParchmentCardContent,
}
