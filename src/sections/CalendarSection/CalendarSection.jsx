import { Typography } from "antd";
import Reveal, { RevealWords } from "../../components/Reveal";
import { useLanguage } from "../../context/language";
import styles from "./CalendarSection.module.css";

const { Text } = Typography;

function HeartOutline() {
  return (
    <svg
      className={styles.heartSvg}
      viewBox="0 0 80 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 68C37.5 65.5 8 46.5 8 24.5C8 13.8 16 6.5 25.5 6.5C32.5 6.5 37.5 10.5 40 16C42.5 10.5 47.5 6.5 54.5 6.5C64 6.5 72 13.8 72 24.5C72 46.5 42.5 65.5 40 68Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DecorativeFlourish() {
  return (
    <svg
      className={styles.flourishSvg}
      viewBox="0 0 180 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 14C12 22 24 31 52 29C84 27 98 11 134 11C154 11 168 17 165 25C163 29 158 29 156 26"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CalendarSection() {
  const { language, text } = useLanguage();
  const calendar = text.calendar;

  return (
    <section
      className={styles.section}
      style={{
        "--calendar-bg": `url(${calendar.backgroundImage})`,
      }}
    >
      {/* Blurred photo backdrop + dark overlay */}
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        {/* Month title */}
        <RevealWords
          text={calendar.monthName}
          className={`${styles.monthTitle} ${
            language === "en" ? styles.monthTitleEn : ""
          }`}
        />

        {/* 7-column calendar strip */}
        <Reveal variant="zoom" delay={120}>
          <div className={styles.grid}>
            {/* Weekdays row */}
            {calendar.weekdays.map((dayName) => (
              <div key={dayName} className={styles.weekdayCell}>
                <Text className={styles.weekdayText}>{dayName}</Text>
              </div>
            ))}

            {/* Dates row */}
            {calendar.days.map((dayNumber, index) => {
              const isActive = dayNumber === calendar.activeDay;

              return (
                <div key={dayNumber ?? `empty-${index}`} className={styles.dayCell}>
                  {isActive && <HeartOutline />}
                  {dayNumber != null && (
                    <Text
                      className={`${styles.dayNumber} ${
                        isActive ? styles.activeDayNumber : ""
                      }`}
                    >
                      {dayNumber}
                    </Text>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Bottom decorative swash */}
        <Reveal variant="fade" delay={300} className={styles.flourishWrapper}>
          <DecorativeFlourish />
        </Reveal>
      </div>
    </section>
  );
}
