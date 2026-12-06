import { useEffect, useRef, useState } from 'react'
import { Button, Tooltip } from 'antd'
import { PauseCircleFilled, PlayCircleFilled } from '@ant-design/icons'
import { useLanguage } from '../../context/language'
import styles from './MusicPlayer.module.css'

// Երաժշտությունը սկսում է 12-րդ վայրկյանից (բաց է թողնվում ներածությունը)։
const MUSIC_START_SECONDS = 12

export default function MusicPlayer() {
  const { text } = useLanguage()
  const music = text.music
  const audioRef = useRef(null)
  const userPausedRef = useRef(false)
  const [playing, setPlaying] = useState(false)

  const toggleAudio = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      userPausedRef.current = true
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      userPausedRef.current = false
      if (audio.currentTime < MUSIC_START_SECONDS) {
        audio.currentTime = MUSIC_START_SECONDS
      }
      await audio.play()
      setPlaying(true)
    } catch (error) {
      console.error('Audio playback failed:', error)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Ցիկլը նորից սկսել 12-րդ վայրկյանից, ոչ թե սկզբից։
    const handleEnded = () => {
      audio.currentTime = MUSIC_START_SECONDS
      audio.play().catch((error) => {
        console.error('Audio playback failed:', error)
        setPlaying(false)
      })
    }

    audio.addEventListener('ended', handleEnded)
    return () => audio.removeEventListener('ended', handleEnded)
  }, [])

  // Կայքը բացելիս 1 վայրկյան հետո փորձել միացնել; scroll-ի ժամանակ էլ միացնել։
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let cancelled = false

    const removeScrollTrigger = () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleScroll)
      window.removeEventListener('touchmove', handleScroll)
    }

    const startPlayback = async () => {
      if (cancelled || userPausedRef.current || !audio.paused) return
      if (audio.currentTime < MUSIC_START_SECONDS) {
        audio.currentTime = MUSIC_START_SECONDS
      }
      await audio.play()
      if (!cancelled && !userPausedRef.current) {
        setPlaying(true)
        removeScrollTrigger()
      }
    }

    const handleScroll = () => {
      startPlayback().catch(() => {})
    }

    // Scroll սկսելիս միացնել (եթե օգտատերը դեռ չի pause արել)։
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleScroll, { passive: true })
    window.addEventListener('touchmove', handleScroll, { passive: true })

    const timer = setTimeout(() => {
      startPlayback().catch((error) => {
        // Բրաուզերը կարող է արգելել autoplay-ը մինչև առաջին user gesture-ը։
        console.error('Audio playback failed:', error)
      })
    }, 1000)

    return () => {
      cancelled = true
      clearTimeout(timer)
      removeScrollTrigger()
    }
  }, [])

  return (
    <div className={styles.wrapper}>
      <audio ref={audioRef} src="/audio/music.mp3" preload="metadata" />
      {playing && (
        <span className={styles.playing} aria-hidden="true">
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
      )}
      <Tooltip title={playing ? music.pause : music.play}>
        <Button
          type="primary"
          shape="circle"
          size="large"
          aria-label={playing ? music.pause : music.play}
          icon={playing ? <PauseCircleFilled /> : <PlayCircleFilled />}
          onClick={toggleAudio}
          className={styles.button}
        />
      </Tooltip>
    </div>
  )
}
