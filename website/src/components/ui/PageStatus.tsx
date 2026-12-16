import { Compass, RefreshCw, WifiOff } from 'lucide-react'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { getApiErrorMessage } from '../../api/client'
import Button from './Button'

// Full-page states shown by the router while data loads or when it fails.

export function PageLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-muted" role="status">
      <Compass className="size-10 animate-spin text-brand-600 [animation-duration:2s]" aria-hidden="true" />
      <p>Loading tours…</p>
    </div>
  )
}

export function PageError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : getApiErrorMessage(error, 'Something went wrong while loading this page.')

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-slate-100 text-brand-600">
        <WifiOff className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-extrabold">We couldn't load this page</h1>
      <p className="mt-3 max-w-md text-muted">{message}</p>
      <Button variant="outline" className="mt-8" onClick={() => window.location.reload()}>
        <RefreshCw className="size-4" aria-hidden="true" />
        Try again
      </Button>
    </div>
  )
}
