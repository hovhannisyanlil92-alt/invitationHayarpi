import { Fragment, createElement } from 'react'
import useInView from './useInView'
import styles from './Reveal.module.css'

/**
 * Animates a heading word by word once it scrolls into view.
 * Keeps a plain text node between words so natural spacing is preserved.
 */
export default function RevealWords({
  as: Tag = 'h2',
  text,
  className = '',
  delay = 0,
  stagger = 70,
  ...rest
}) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const words = String(text ?? '').split(' ')

  const wordNodes = words.map((word, index) =>
    createElement(
      Fragment,
      { key: `${word}-${index}` },
      createElement(
        'span',
        {
          className: `${styles.word} ${inView ? styles.wordVisible : ''}`,
          style: { transitionDelay: `${delay + index * stagger}ms` },
        },
        word,
      ),
      index < words.length - 1 ? ' ' : null,
    ),
  )

  return createElement(
    Tag,
    { ref, className: `${styles.words} ${className}`.trim(), ...rest },
    wordNodes,
  )
}
