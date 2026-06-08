import { ReactNode } from "react"

interface SectionProps {
  title?: string
  description?: string
  children: ReactNode
  className?: string
  headerAction?: ReactNode
}

export function Section({ title, description, children, className = "", headerAction }: SectionProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {(title || headerAction) && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            {title && <h2 className="text-xl font-semibold text-gray-900">{title}</h2>}
            {description && (
              <p className="text-sm text-gray-500 mt-1">{description}</p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      {children}
    </div>
  )
}
