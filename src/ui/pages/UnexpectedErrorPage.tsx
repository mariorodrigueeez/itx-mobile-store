import { Button } from '@/ui/components/Button'
import { ErrorMessage } from '@/ui/components/ErrorMessage'

/** Último recurso ante un error de render: no depende del layout ni de los providers. */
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
