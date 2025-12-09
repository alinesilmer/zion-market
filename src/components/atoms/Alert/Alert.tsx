"use client"

import type React from "react"
import { cn } from "../../../utils/cn";
import { AlertCircle, CheckCircle, Info, XCircle, X } from "lucide-react"

export interface AlertProps {
  variant?: "info" | "success" | "warning" | "error"
  title?: string
  children: React.ReactNode
  onClose?: () => void
  className?: string
}

const Alert: React.FC<AlertProps> = ({ variant = "info", title, children, onClose, className }) => {
  const variants = {
    info: {
      container: "bg-blue-50 border-blue-200 text-blue-900",
      icon: <Info className="w-5 h-5 text-blue-600" />,
      title: "text-blue-900",
    },
    success: {
      container: "bg-green-50 border-green-200 text-green-900",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
      title: "text-green-900",
    },
    warning: {
      container: "bg-yellow-50 border-yellow-200 text-yellow-900",
      icon: <AlertCircle className="w-5 h-5 text-yellow-600" />,
      title: "text-yellow-900",
    },
    error: {
      container: "bg-red-50 border-red-200 text-red-900",
      icon: <XCircle className="w-5 h-5 text-red-600" />,
      title: "text-red-900",
    },
  }

  const style = variants[variant]

  return (
    <div className={cn("flex gap-3 p-4 rounded-lg border-2", style.container, className)}>
      <div className="flex-shrink-0 mt-0.5">{style.icon}</div>
      <div className="flex-1">
        {title && <h4 className={cn("font-semibold mb-1", style.title)}>{title}</h4>}
        <div className="text-sm">{children}</div>
      </div>
      {onClose && (
        <button onClick={onClose} className="flex-shrink-0 p-1 rounded hover:bg-black/5 transition-colors">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

export default Alert
