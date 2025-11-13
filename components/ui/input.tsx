import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  inputSize?: "sm" | "default" | "lg"
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, inputSize = "default", ...props }, ref) => {
    const sizeClasses = {
      sm: "h-8 px-3 py-1.5 text-sm", // 32px height
      default: "h-10 px-3 py-2 text-sm", // 40px height
      lg: "h-12 px-3 py-2.5 text-sm", // 48px height
    }

    return (
      <input
        type={type}
        className={cn(
          "flex w-full rounded-md border border-theme-input-border bg-theme-input-bg ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-theme-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ease-in-out hover:border-theme-input-border/80 focus:border-theme-accent/50",
          sizeClasses[inputSize],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
