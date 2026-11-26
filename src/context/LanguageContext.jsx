import { useEffect, useState } from 'react'
import { translations } from '../data/translations'
import { LanguageContext } from './LanguageContextInstance'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language')
    if (saved === 'ID' || saved === 'EN') return saved
    return 'EN'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language.toLowerCase()
  }, [language])

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'EN' ? 'ID' : 'EN'))
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language] || translations.EN,
    isID: language === 'ID',
    isEN: language === 'EN',
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}