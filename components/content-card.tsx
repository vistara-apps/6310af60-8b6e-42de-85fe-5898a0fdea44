"use client"

import * as React from "react"
import { Copy, Download, Trash2, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, truncateText } from "@/lib/utils"

interface ContentCardProps {
  variant?: "generated" | "repurposed" | "default"
  title?: string
  content: string
  inputContent?: string
  status?: "pending" | "processing" | "completed" | "failed"
  createdAt?: Date
  onCopy?: () => void
  onDownload?: () => void
  onDelete?: () => void
  className?: string
}

const statusConfig = {
  pending: {
    icon: Clock,
    label: "Pending",
    className: "text-yellow-600 bg-yellow-50"
  },
  processing: {
    icon: Clock,
    label: "Processing",
    className: "text-blue-600 bg-blue-50"
  },
  completed: {
    icon: CheckCircle,
    label: "Completed",
    className: "text-green-600 bg-green-50"
  },
  failed: {
    icon: AlertCircle,
    label: "Failed",
    className: "text-red-600 bg-red-50"
  }
}

export function ContentCard({
  variant = "default",
  title,
  content,
  inputContent,
  status = "completed",
  createdAt,
  onCopy,
  onDownload,
  onDelete,
  className
}: ContentCardProps) {
  const [copied, setCopied] = React.useState(false)
  const StatusIcon = statusConfig[status].icon

  const handleCopy = async () => {
    if (content && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(content)
        setCopied(true)
        onCopy?.()
        setTimeout(() => setCopied(false), 2000)
      } catch (error) {
        console.error("Failed to copy content:", error)
      }
    }
  }

  const getVariantTitle = () => {
    if (title) return title
    if (variant === "generated") return "Generated Content"
    if (variant === "repurposed") return "Repurposed Content"
    return "Content"
  }

  return (
    <Card variant={variant} className={cn("w-full", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{getVariantTitle()}</CardTitle>
            {createdAt && (
              <p className="text-sm text-text-secondary">
                {formatDate(createdAt)}
              </p>
            )}
          </div>
          
          {/* Status Badge */}
          <div className={cn(
            "flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium",
            statusConfig[status].className
          )}>
            <StatusIcon className="h-3 w-3" />
            <span>{statusConfig[status].label}</span>
          </div>
        </div>

        {/* Input Content Preview */}
        {inputContent && (
          <div className="mt-3 p-3 bg-gray-50 rounded-md-custom">
            <p className="text-xs text-text-secondary mb-1">Original Input:</p>
            <p className="text-sm text-text-primary">
              {truncateText(inputContent, 100)}
            </p>
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        {status === "completed" && content ? (
          <div className="space-y-3">
            <div className="p-4 bg-surface border border-gray-200 rounded-md-custom">
              <p className="text-body text-text-primary whitespace-pre-wrap">
                {content}
              </p>
            </div>
          </div>
        ) : status === "processing" ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-sm text-text-secondary">Processing your request...</p>
            </div>
          </div>
        ) : status === "failed" ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-2">
              <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
              <p className="text-sm text-red-600">Failed to process content</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-2">
              <Clock className="h-8 w-8 text-yellow-500 mx-auto" />
              <p className="text-sm text-text-secondary">Waiting to process...</p>
            </div>
          </div>
        )}
      </CardContent>

      {status === "completed" && content && (
        <CardFooter className="pt-0">
          <div className="flex items-center space-x-2 w-full">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="flex-1"
            >
              <Copy className="h-4 w-4 mr-2" />
              {copied ? "Copied!" : "Copy"}
            </Button>
            
            {onDownload && (
              <Button
                variant="outline"
                size="sm"
                onClick={onDownload}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            )}
            
            {onDelete && (
              <Button
                variant="outline"
                size="sm"
                onClick={onDelete}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  )
}
