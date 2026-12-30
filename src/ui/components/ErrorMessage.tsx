import type { ReactNode } from 'react'

interface ErrorMessageProps {
  title: string
  description: string
  action: ReactNode
}

export function ErrorMessage({ title, description, action }: ErrorMessageProps) {
  return (
    <div role="alert" className="max-w-prose py-16">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 mb-6 text-muted">{description}</p>
      {action}
    </div>
  )
}
