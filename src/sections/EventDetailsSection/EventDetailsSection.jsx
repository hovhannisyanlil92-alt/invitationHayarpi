import { useState } from 'react'
import { Button, Modal } from 'antd'
import { churchIcon, locationIcon, restaurantIcon } from '../../assets/icons'
import Reveal, { RevealWords } from '../../components/Reveal'
import { useLanguage } from '../../context/language'
import styles from './EventDetailsSection.module.css'

function PlaceCard({ icon, data, mapButton, iconClassName = '' }) {
  const [mapOpen, setMapOpen] = useState(false)

  return (
    <article className={styles.placeCard}>
      <img
        src={icon}
        alt=""
        className={`${styles.placeIcon}${iconClassName ? ` ${iconClassName}` : ''}`}
      />
      <h3 className={styles.placeTitle}>{data.title}</h3>
      <p className={styles.placeTime}>{data.time}</p>
      <p className={styles.placeName}>{data.place}</p>
      <p className={styles.placeAddress}>
        <img src={locationIcon} alt="" className={styles.miniIcon} />
        {data.address}
      </p>
      {data.mapEmbedUrl ? (
        <>
          <Button
            shape="round"
            onClick={() => setMapOpen(true)}
            className={styles.mapButton}
          >
            {mapButton}
          </Button>
          <Modal
            open={mapOpen}
            onCancel={() => setMapOpen(false)}
            footer={null}
            title={data.place}
            width={720}
            centered
          >
            <iframe
              className={styles.mapFrame}
              src={data.mapEmbedUrl}
              title={data.place}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Modal>
        </>
      ) : (
        <Button
          shape="round"
          href={data.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapButton}
        >
          {mapButton} ↗
        </Button>
      )}
    </article>
  )
}

export default function EventDetailsSection() {
  const { text } = useLanguage()
  const event = text.event
  const hero = text.hero

  return (
    <section id="details" className={styles.section}>
      <div className={styles.inner}>
        <RevealWords text={event.title} className={styles.title} />

        <Reveal
          variant="zoom"
          delay={120}
          className={styles.venuePhoto}
          role="img"
          aria-label={event.reception.place}
        >
          <span className={styles.venueLabel}>{}</span>
        </Reveal>

        <div className={styles.places}>
          <Reveal delay={120}>
            <PlaceCard
              icon={churchIcon}
              data={event.ceremony}
              mapButton={event.mapButton}
            />
          </Reveal>
          <Reveal delay={240}>
            <PlaceCard
              icon={restaurantIcon}
              data={event.reception}
              mapButton={event.mapButton}
              iconClassName={styles.receptionIcon}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
