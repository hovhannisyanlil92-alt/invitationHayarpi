import { useEffect, useRef, useState } from 'react'

const supportsObserver = () =>
  typeof window !== 'undefined' && 'IntersectionObserver' in window

/**
 * Tracks whether an element has entered the viewport.
 * Returns [ref, inView].
 *
 * A lightweight scroll fallback also catches elements that are jumped past
 * (for example when a user flicks to the bottom), so content never stays hidden.
 */
export default function useInView({
  once = true,
  threshold = 0.18,
  rootMargin = '0px 0px -8% 0px',
} = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => !supportsObserver())

  useEffect(() => {
    const node = ref.current
    if (!node || !supportsObserver()) return undefined

    let observer = null
    let frame = 0

    function stop() {
      if (observer) observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    function checkPosition() {
      frame = 0
      if (node.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setInView(true)
        stop()
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(checkPosition)
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) stop()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    window.addEventListener('scroll', onScroll, { passive: true })

    return stop
  }, [once, threshold, rootMargin])

  return [ref, inView]
}
