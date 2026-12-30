import type { ComponentProps } from 'react'

export function Button({ className = '', type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={`min-h-14 cursor-pointer rounded-xl bg-primary px-7 text-lg font-bold text-white transition-colors hover:bg-primary-dark active:bg-ink aria-disabled:cursor-progress aria-disabled:bg-muted ${className}`}
      {...props}
    />
  )
}
