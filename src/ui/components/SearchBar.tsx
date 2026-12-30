import { useRef } from 'react'
import { Icon } from './Icon'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const clear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <search className="w-full md:w-96">
      <label htmlFor="product-search" className="mb-2 block font-semibold">
        Buscar por marca o modelo
      </label>
      <div className="relative text-ink">
        <Icon name="search" className="pointer-events-none absolute top-4 left-4 size-6 text-primary" />
        <input
          ref={inputRef}
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Por ejemplo, Liquid Z6"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="h-14 w-full rounded-xl bg-white pr-14 pl-13 text-lg caret-primary placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={clear}
            className="absolute top-1.5 right-1.5 grid size-11 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-ground hover:text-ink focus-visible:outline-primary!"
          >
            <span className="sr-only">Borrar búsqueda</span>
            <Icon name="close" />
          </button>
        )}
      </div>
    </search>
  )
}
