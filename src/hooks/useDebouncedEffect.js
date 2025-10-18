import { useEffect } from 'react'

export function useDebouncedEffect(callback, delay, deps = []) {
  useEffect(() => {
    let cleanup
    const handler = setTimeout(() => {
      cleanup = callback()
    }, delay)

    return () => {
      clearTimeout(handler)
      if (typeof cleanup === 'function') {
        cleanup()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
