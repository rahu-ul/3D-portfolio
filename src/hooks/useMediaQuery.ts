import { useSyncExternalStore } from 'react'

/** Subscribes to a CSS media query without effects or state juggling. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
export const useIsCoarsePointer = () => useMediaQuery('(pointer: coarse)')
export const useIsNarrow = () => useMediaQuery('(max-width: 760px)')
