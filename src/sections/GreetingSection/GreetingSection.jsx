import Reveal, { RevealWords } from '../../components/Reveal'
import { useLanguage } from '../../context/language'
import styles from './GreetingSection.module.css'

export default function GreetingSection() {
  const { language, text } = useLanguage()
  const { greeting } = text

  return (
    <section id="greeting" className={styles.section}>
      <div className={styles.inner}>
        <RevealWords
          text={greeting.title}
          className={`${styles.title} ${language === 'en' ? styles.titleEn : ''}`}
        />

        <div className={styles.paragraphs}>
          {greeting.paragraphs.map((paragraph, index) => (
            <Reveal
              as="p"
              key={index}
              delay={120 + index * 140}
              className={`${styles.paragraph} ${index === 0 ? styles.lead : ''}`}
            >
              {paragraph}
            </Reveal>
          ))}
          {greeting.highlight ? (
            <Reveal as="div" delay={120 + greeting.paragraphs.length * 140} className={styles.reminder}>
              <span className={styles.reminderLabel}>{greeting.highlight.label}</span>
              <span className={`${styles.reminderDate} ${language === 'en' ? styles.reminderDateEn : ''}`}>
                {greeting.highlight.date}
              </span>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
