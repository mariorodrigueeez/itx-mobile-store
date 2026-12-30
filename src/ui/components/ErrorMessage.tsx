import type { ReactNode } from 'react'
import { EmptySlot } from './EmptySlot'

interface ErrorMessageProps {
  title: string
  description: string
  action: ReactNode
}

export function ErrorMessage({ title, description, action }: ErrorMessageProps) {
  return (
    <div role="alert" className="py-12">
      <EmptySlot>
        <h2 className="font-display text-3xl font-extrabold text-balance">{title}</h2>
        <p className="mt-2 mb-6 text-lg text-muted">{description}</p>
        {action}
      </EmptySlot>
    </div>
  )
}
