import Reveal, { RevealWords } from '../../components/Reveal'
import { useLanguage } from '../../context/language'
import styles from './GreetingSection.module.css'

function DecorativeFlourish() {
  return (
    <svg
      className={styles.flourish}
      viewBox="0 0 240 86"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M45.6 53.1C47.8 55 48.8 58 48.8 61C48.8 66.5 42 70.8 34 70.8C20 70.8 9.8 61 9.8 48C9.8 31 28 20.7 52 20.7C73 20.7 89 34 104.7 44.8C122 57 141 75.2 162 75.2C194 75.2 219.9 59 219.9 36C219.9 18 206 6.1 188 6.1C173 6.1 162 8.5 153.8 15.9C146.5 22 142.9 26.5 142.9 32C142.9 42.5 148.5 49.2 156 49.2C164 49.2 169.9 42.5 169.9 34C169.9 25 162 21.5 152.3 15.8C142 10 132 9.2 119 9.2C105 9.2 97.8 13.5 97.8 20C97.8 25.5 100.5 28.5 104.8 28.6C107.6 28.6 107.6 32.2 103.2 31.4C98.5 31 94.2 26.5 94.2 20C94.2 11.5 103.5 6.8 119 6.8C133 6.8 143 8 153.7 14.2C163.5 20 172.1 24.5 172.1 34C172.1 43.5 165 50.8 156 50.8C147 50.8 139.1 43.5 139.1 32C139.1 25.5 144.5 20.5 152.2 14.1C161 6.5 172.5 3.9 188 3.9C208 3.9 224.1 17 224.1 36C224.1 60.5 196 76.8 162 76.8C140 76.8 120.5 58.5 103.3 47.2C87.5 36.5 72 25.3 52 25.3C30.5 25.3 14.2 33 14.2 48C14.2 60 22 69.2 34 69.2C40.5 69.2 46.2 65.5 46.2 61C46.2 58.2 44.5 56.2 42.4 54.9C41.2 53.8 43.2 51.5 45.6 53.1Z" />
    </svg>
  )
}

export default function GreetingSection() {
  const { language, text } = useLanguage()
  const { greeting } = text

  return (
    <section id="greeting" className={styles.section}>
      <div className={styles.inner}>
        <Reveal variant="zoom">
          <DecorativeFlourish />
        </Reveal>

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
        </div>
      </div>
    </section>
  )
}
