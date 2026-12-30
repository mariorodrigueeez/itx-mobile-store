/** Tonos orientativos: el API solo da el nombre comercial del color. */
const TONES: [pattern: RegExp, hex: string][] = [
  [/black/i, '#1b1b1f'],
  [/white/i, '#ffffff'],
  [/gold/i, '#d9b25f'],
  [/silver/i, '#c3c7cd'],
  [/gr[ae]y|graphite/i, '#7b7f87'],
  [/blue/i, '#2f62c9'],
  [/green/i, '#3f9b6c'],
  [/pink/i, '#f29bbb'],
  [/red\b/i, '#c22f3a'],
  [/yellow/i, '#f3cf3a'],
]

/** Fondo CSS para la muestra de color, o `null` si el nombre no permite deducirlo. */
export function getSwatch(colorName: string): string | null {
  const [first, second] = TONES.filter(([pattern]) => pattern.test(colorName)).map(([, hex]) => hex)
  if (!first) return null
  return second ? `linear-gradient(135deg, ${first} 50%, ${second} 50%)` : first
}
