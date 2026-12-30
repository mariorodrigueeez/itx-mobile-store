import type { ProductOption } from '@/domain/product/product'

interface OptionSelectorProps {
  legend: string
  name: string
  options: ProductOption[]
  value: number | null
  onChange: (code: number) => void
}

export function OptionSelector({ legend, name, options, value, onChange }: OptionSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.code}
            className="relative flex min-h-11 cursor-pointer items-center rounded-md border border-control px-4 py-2 text-sm transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={option.code}
              checked={option.code === value}
              onChange={() => onChange(option.code)}
              required
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {option.name || 'Sin especificar'}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
