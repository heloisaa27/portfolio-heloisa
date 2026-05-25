import { createContext } from 'react'
import type { Language, Translation } from '../data/translations'

export type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  t: Translation
}

export const LANGUAGE_STORAGE_KEY = 'portfolio-language'

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export function isLanguage(value: string | null): value is Language {
  return value === 'pt' || value === 'en'
}

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'pt'
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)

  return isLanguage(storedLanguage) ? storedLanguage : 'pt'
}
