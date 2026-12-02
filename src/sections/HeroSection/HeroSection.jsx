import { useLanguage } from '../../context/language'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  const { text } = useLanguage()
  const { hero } = text

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <h1 className={`${styles.names} ${styles.namesEn}`}>{hero.title}</h1>
      </div>

      <a href="#greeting" className={styles.scroll} aria-label={hero.scrollHint}>
        <span>{hero.scrollHint}</span>
        <span className={styles.arrow}>↓</span>
      </a>
    </section>
  )
}
