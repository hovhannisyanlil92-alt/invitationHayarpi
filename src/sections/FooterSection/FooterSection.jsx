import Reveal, { RevealWords } from '../../components/Reveal'
import { useLanguage } from '../../context/language'
import styles from './FooterSection.module.css'

export default function FooterSection() {
  const { language, text } = useLanguage()

  return (
    <footer id="footer" className={styles.footer}>
      <Reveal variant="fade" className={styles.flourishWrap}>
        <svg
          className={styles.flourish}
          viewBox="0 0 600 110"
          fill="#ffffff"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M15 79C22 72 34 66 58 65C95 64 130 81 170 81C198 81 218 75 238 64C244 45 250 25 258 16C264 10 274 13 274 23C274 36 263 52 249 67C245 73 243 80 245 85C249 87 260 80 275 69L277 73C262 86 247 97 236 96C230 95 231 82 236 70C218 78 198 84 170 84C130 84 95 67 58 68C36 69 25 76 20 83C16 87 11 83 15 79ZM265 18C260 19 255 30 251 44C249 52 248 58 248 61C254 55 262 42 267 28C269 22 268 18 265 18ZM289 51C296 51 300 56 299 63C303 63 308 61 313 55L314 58C308 64 303 66 298 66C296 78 289 87 280 87C272 87 269 79 271 68C273 57 281 51 289 51ZM288 57C283 57 279 63 278 70C277 77 279 81 283 81C288 81 292 75 293 67C294 61 292 57 288 57ZM313 51C316 51 317 55 317 62C317 70 317 77 319 79C322 79 329 66 334 55C336 51 340 51 341 54C341 57 342 60 348 61L348 64C341 64 338 61 337 58C331 71 323 86 315 86C310 86 309 78 309 67C309 57 310 51 313 51ZM346 61C349 52 355 48 362 48C369 48 372 55 368 62C365 65 358 66 353 66C351 74 354 80 362 80C374 80 396 48 432 48C464 48 486 65 515 65C548 65 568 58 581 47C584 44 588 47 585 52C575 66 552 68 515 68C486 68 464 51 432 51C398 51 378 87 359 87C347 87 343 79 344 68C344 65 345 63 346 61ZM360 52C356 52 353 56 352 62C357 62 362 61 365 59C366 55 364 52 360 52Z" />
        </svg>
      </Reveal>

      <RevealWords
        text={text.footer.title}
        delay={100}
        className={`${styles.title} ${language === 'en' ? styles.titleEn : ''}`}
      />
    </footer>
  )
}
