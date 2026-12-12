import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { detectWebGL } from '../hooks/useWebGL'
import { useInView } from '../hooks/useInView'
import { useIsCoarsePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { PosterFallback } from './PosterFallback'

const HeroScene = lazy(() => import('./HeroScene'))

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * Hero artwork. Order of events:
 *  1. The SVG poster is part of the initial HTML, so there is no empty space or layout shift.
 *  2. After the page is idle, the WebGL chunk is requested (only if WebGL exists).
 *  3. When the canvas reports ready it cross-fades over the poster.
 *  4. Rendering pauses whenever the hero is off screen.
 */
export function HeroVisual() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '100px' })
  const reduced = usePrefersReducedMotion()
  const coarse = useIsCoarsePointer()
  const [mount, setMount] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    if (!detectWebGL()) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void }
    if (w.requestIdleCallback) {
      const h = w.requestIdleCallback(() => setMount(true), { timeout: 1200 })
      return () => w.cancelIdleCallback?.(h)
    }
    const id = window.setTimeout(() => setMount(true), 400)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const showScene = mount && !failed

  return (
    <div ref={ref} className="hero__visual" data-ready={ready}>
      <div className="hero__poster" aria-hidden={ready}>
        <PosterFallback />
      </div>
      {showScene && (
        <div className="hero__canvas">
          <SceneBoundary onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <HeroScene
                active={inView && tabVisible}
                reducedMotion={reduced}
                coarsePointer={coarse}
                onReady={() => setReady(true)}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
