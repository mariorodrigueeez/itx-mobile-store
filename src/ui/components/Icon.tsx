const PATHS = {
  arrowLeft: 'M19 12H5m6-6-6 6 6 6',
  bag: 'M5 8h14l1 12H4L5 8Zm4 3V7a3 3 0 0 1 6 0v4',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  close: 'm6 6 12 12M18 6 6 18',
  search: 'M16 16l4.5 4.5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  warning: 'M12 8v5m0 3.5v.01M12 3 2.5 20h19L12 3Z',
}

interface IconProps {
  name: keyof typeof PATHS
  className?: string
}

/** Icono decorativo: el texto accesible lo aporta quien lo usa. */
export function Icon({ name, className = 'size-5' }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`shrink-0 fill-none stroke-current stroke-2 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
