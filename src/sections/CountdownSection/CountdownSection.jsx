import Reveal, { RevealWords } from '../../components/Reveal'
import { weddingDate } from '../../data/inviteTexts'
import { useLanguage } from '../../context/language'
import useCountdown from './useCountdown'
import styles from './CountdownSection.module.css'

const pad = (value) => String(value).padStart(2, '0')

export default function CountdownSection() {
  const { text } = useLanguage()
  const countdown = text.countdown
  const { days, hours, minutes, seconds, finished } = useCountdown(weddingDate.iso)

  const units = [
    { key: 'days', value: days },
    { key: 'hours', value: pad(hours) },
    { key: 'minutes', value: pad(minutes) },
    { key: 'seconds', value: pad(seconds) },
  ]

  return (
    <section id="countdown" className={styles.section}>
      <div className={styles.inner}>
        <RevealWords text={countdown.title} className={styles.title} />

        {finished ? (
          <Reveal as="p" className={styles.finished} delay={150}>
            {countdown.finished}
          </Reveal>
        ) : (
          <div className={styles.units}>
            {units.map(({ key, value }, index) => (
              <Reveal
                key={key}
                delay={index * 110}
                className={styles.unit}
              >
                <span className={styles.value}>{value}</span>
                <span className={styles.label}>{countdown.units[key]}</span>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
