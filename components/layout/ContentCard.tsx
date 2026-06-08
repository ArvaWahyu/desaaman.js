import { ReactNode } from "react"

interface ContentCardProps {
  children: ReactNode
  className?: string
  padding?: "none" | "sm" | "md" | "lg"
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
}

export function ContentCard({ children, className = "", padding = "md" }: ContentCardProps) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-sm ${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  )
}
