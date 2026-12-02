import { useEffect, useMemo, useState } from 'react'
import { inviteTexts } from '../data/inviteTexts'
import { LanguageContext } from './language'

const STORAGE_KEY = 'hayarpi-wedding-language'

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'hy'

  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === 'en' || saved === 'hy' ? saved : 'hy'
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language
    document.title =
      language === 'en'
        ? 'David & Hayarpi · Wedding Invitation'
        : 'Դավիթ & Հայարփի · Հրավեր'
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      isEnglish: language === 'en',
      text: inviteTexts[language],
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
