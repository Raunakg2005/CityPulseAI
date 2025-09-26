import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const pirateButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 transform active:scale-95 pirate-shadow",
  {
    variants: {
      variant: {
        default: "bg-pirate-red text-white hover:bg-pirate-red/90 treasure-glow",
        secondary: "bg-ocean-blue text-white hover:bg-ocean-blue/90",
        treasure: "bg-treasure-gold text-charcoal hover:bg-treasure-gold/90 treasure-glow",
        wood: "wood-texture text-white hover:opacity-90",
        outline: "border-2 border-pirate-red text-pirate-red hover:bg-pirate-red hover:text-white",
        ghost: "text-pirate-red hover:bg-pirate-red/10",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface PirateButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof pirateButtonVariants> {
  asChild?: boolean
}

const PirateButton = React.forwardRef<HTMLButtonElement, PirateButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(pirateButtonVariants({ variant, size, className }))} ref={ref} {...props} />
  },
)
PirateButton.displayName = "PirateButton"

export { PirateButton, pirateButtonVariants }
