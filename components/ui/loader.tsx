import * as React from "react"
import { cn } from "@/lib/utils"

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "spinner" | "bars"
  size?: "sm" | "md" | "lg"
}

const Loader = React.forwardRef<HTMLDivElement, LoaderProps>(
  ({ className, variant = "spinner", size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-6 h-6", 
      lg: "w-8 h-8"
    }

    if (variant === "spinner") {
      return (
        <div
          ref={ref}
          className={cn(
            "animate-spin rounded-full border-2 border-gray-300 border-t-primary",
            sizeClasses[size],
            className
          )}
          {...props}
        />
      )
    }

    if (variant === "bars") {
      return (
        <div
          ref={ref}
          className={cn("flex space-x-1", className)}
          {...props}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "bg-primary animate-pulse",
                size === "sm" && "w-1 h-3",
                size === "md" && "w-1.5 h-4",
                size === "lg" && "w-2 h-5"
              )}
              style={{
                animationDelay: `${i * 0.1}s`,
                animationDuration: "0.6s"
              }}
            />
          ))}
        </div>
      )
    }

    return null
  }
)
Loader.displayName = "Loader"

export { Loader }
