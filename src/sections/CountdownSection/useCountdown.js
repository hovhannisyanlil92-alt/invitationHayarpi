import { useEffect, useState } from 'react'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function getRemaining(targetDate) {
  const difference = new Date(targetDate).getTime() - Date.now()

  if (Number.isNaN(difference) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true }
  }

  return {
    days: Math.floor(difference / DAY),
    hours: Math.floor((difference % DAY) / HOUR),
    minutes: Math.floor((difference % HOUR) / MINUTE),
    seconds: Math.floor((difference % MINUTE) / SECOND),
    finished: false,
  }
}

export default function useCountdown(targetDate) {
  const [remaining, setRemaining] = useState(() => getRemaining(targetDate))

  useEffect(() => {
    const timer = setInterval(() => setRemaining(getRemaining(targetDate)), SECOND)
    return () => clearInterval(timer)
  }, [targetDate])

  return remaining
}
