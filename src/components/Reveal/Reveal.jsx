import { createElement } from 'react'
import useInView from './useInView'
import styles from './Reveal.module.css'

const variants = {
  up: styles.up,
  down: styles.down,
  left: styles.left,
  right: styles.right,
  zoom: styles.zoom,
  fade: styles.fade,
}

/**
 * Fades/slides its children into view when scrolled into the viewport.
 * `delay` is in milliseconds and works well for staggering siblings.
 */
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView()

  return createElement(
    Tag,
    {
      ref,
      'data-reveal': inView ? 'visible' : 'hidden',
      className: `${styles.reveal} ${variants[variant] || variants.up} ${
        inView ? styles.visible : ''
      } ${className}`.trim(),
      style: { transitionDelay: `${delay}ms`, ...style },
      ...rest,
    },
    children,
  )
}
