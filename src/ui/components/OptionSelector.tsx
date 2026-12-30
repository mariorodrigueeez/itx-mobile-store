import type { ProductOption } from '@/domain/product/product'
import { Icon } from './Icon'

interface OptionSelectorProps {
  legend: string
  name: string
  options: ProductOption[]
  value: number | null
  onChange: (code: number) => void
  error?: string
  /** Fondo CSS de la muestra que acompaña a cada opción, si procede. */
  getSwatch?: (name: string) => string | null
}

export function OptionSelector({
  legend,
  name,
  options,
  value,
  onChange,
  error,
  getSwatch,
}: OptionSelectorProps) {
  const errorId = `${name}-error`

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const swatch = getSwatch?.(option.name)
          return (
            <label
              key={option.code}
              className={`relative flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-2 font-semibold transition-colors hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${error ? 'border-danger' : 'border-control'}`}
            >
              <input
                type="radio"
                name={name}
                value={option.code}
                checked={option.code === value}
                onChange={() => onChange(option.code)}
                required
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              {swatch && (
                <span
                  aria-hidden
                  style={{ background: swatch }}
                  className="size-5 shrink-0 rounded-full ring-1 ring-control"
                />
              )}
              {option.name || 'Sin especificar'}
              <Icon name="check" className="hidden size-5 peer-checked:block" />
            </label>
          )
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 font-medium text-danger">
          <Icon name="warning" />
          {error}
        </p>
      )}
    </fieldset>
  )
}
