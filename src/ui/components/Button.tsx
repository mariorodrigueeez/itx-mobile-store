import type { ComponentProps } from 'react'

export function Button({ className = '', type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={`min-h-12 cursor-pointer rounded-md bg-ink px-6 font-medium text-white transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:bg-muted ${className}`}
      {...props}
    />
  )
}
