interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <search className="w-full sm:w-80">
      <label htmlFor="product-search" className="sr-only">
        Buscar por marca o modelo
      </label>
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar por marca o modelo"
        autoComplete="off"
        spellCheck={false}
        className="h-12 w-full rounded-md border border-control bg-white px-4 placeholder:text-muted"
      />
    </search>
  )
}
