import { Component, type ReactNode, Suspense } from 'react'
import { Button } from './Button'
import { ErrorMessage } from './ErrorMessage'

interface ResourceBoundaryProps {
  children: ReactNode
  /** Skeleton que se muestra mientras se espera al API. */
  fallback: ReactNode
  errorTitle: string
  errorDescription: string
  onRetry: () => void
}

/** Agrupa los estados de carga y error de una petición leída con `use()`. */
export class ResourceBoundary extends Component<ResourceBoundaryProps, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.props.onRetry()
    this.setState({ hasError: false })
  }

  render() {
    const { children, fallback, errorTitle, errorDescription } = this.props

    if (this.state.hasError) {
      return (
        <ErrorMessage
          title={errorTitle}
          description={errorDescription}
          action={<Button onClick={this.retry}>Reintentar</Button>}
        />
      )
    }
    return <Suspense fallback={fallback}>{children}</Suspense>
  }
}
