"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Loader } from "@/components/ui/loader"

interface InputAreaProps {
  variant?: "textarea" | "textInput"
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
  isLoading?: boolean
  disabled?: boolean
  className?: string
  submitLabel?: string
}

export function InputArea({
  variant = "textarea",
  placeholder = "Enter your content here...",
  value = "",
  onChange,
  onSubmit,
  isLoading = false,
  disabled = false,
  className,
  submitLabel = "Generate"
}: InputAreaProps) {
  const [internalValue, setInternalValue] = React.useState(value)

  React.useEffect(() => {
    setInternalValue(value)
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    setInternalValue(newValue)
    onChange?.(newValue)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (internalValue.trim() && !isLoading && !disabled) {
      onSubmit?.(internalValue.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleSubmit(e as any)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      <div className="relative">
        <Textarea
          variant={variant}
          placeholder={placeholder}
          value={internalValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled || isLoading}
          className={cn(
            "resize-none transition-all duration-200",
            variant === "textarea" && "min-h-[120px]",
            variant === "textInput" && "min-h-[60px]",
            isLoading && "opacity-50"
          )}
        />
        
        {/* Character count for textarea variant */}
        {variant === "textarea" && (
          <div className="absolute bottom-2 right-2 text-xs text-text-secondary">
            {internalValue.length}/2000
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          {variant === "textarea" && "Tip: Press Cmd/Ctrl + Enter to submit"}
        </div>
        
        <Button
          type="submit"
          disabled={!internalValue.trim() || isLoading || disabled}
          className="min-w-[120px]"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <Loader variant="spinner" size="sm" />
              <span>Processing...</span>
            </div>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  )
}
