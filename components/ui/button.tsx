import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:scale-[0.98] active:transition-transform active:duration-100",
  {
    variants: {
      variant: {
        default: "bg-[var(--theme-accent)] text-[var(--theme-text-primary)] hover:bg-[var(--theme-accent-hover)] hover:shadow-md active:bg-[var(--theme-accent)]/80",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:shadow-md active:bg-destructive/80",
        outline:
          "border border-input bg-background hover:bg-secondary hover:text-secondary-foreground hover:shadow-sm active:scale-[0.98]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-sm active:bg-secondary/70",
        ghost: "hover:bg-secondary hover:text-secondary-foreground active:bg-secondary/80",
        link: "text-primary underline-offset-4 hover:underline hover:shadow-none",
        accent: "bg-[var(--theme-accent)] text-[var(--theme-text-primary)] hover:bg-[var(--theme-accent-hover)] hover:shadow-md active:bg-[var(--theme-accent)]/80",
      },
      size: {
        default: "h-10 px-4 py-2", // 40px height
        sm: "h-8 rounded-md px-3", // 32px height
        lg: "h-12 rounded-md px-6", // 48px height
        icon: "h-10 w-10", // 40px height/width
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
