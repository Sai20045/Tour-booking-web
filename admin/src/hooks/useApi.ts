import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../api/client'

// Loads data from the API when the component mounts (and when `deps` change).
// Returns the data, loading/error state, and reload() to fetch again.
// While a new request runs, the previous data stays on screen.
export function useApi<T>(load: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  // Which request last finished. Loading = the current request hasn't finished yet.
  const requestKey = JSON.stringify([...deps, version])
  const [settledKey, setSettledKey] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false // a newer request replaced this one, or the page closed
    load()
      .then((result) => {
        if (ignore) return
        setData(result)
        setError(null)
      })
      .catch((err: unknown) => {
        if (!ignore) setError(getErrorMessage(err))
      })
      .finally(() => {
        if (!ignore) setSettledKey(requestKey)
      })
    return () => {
      ignore = true
    }
    // `requestKey` already captures `deps` and `version`; `load` is re-created every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  return { data, error, isLoading: settledKey !== requestKey, reload, setData }
}
