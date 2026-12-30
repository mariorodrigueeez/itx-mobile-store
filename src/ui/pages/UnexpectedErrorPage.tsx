import { Button } from '@/ui/components/Button'
import { ErrorMessage } from '@/ui/components/ErrorMessage'

/** Página para errores inesperados. No usa el resto de la aplicación, por si es lo que ha fallado. */
export function UnexpectedErrorPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      <title>Error | Mobile Store</title>
      <ErrorMessage
        title="Algo ha fallado"
        description="Se ha producido un error inesperado. Recarga la página para continuar."
        action={<Button onClick={() => window.location.reload()}>Recargar</Button>}
      />
    </main>
  )
}
