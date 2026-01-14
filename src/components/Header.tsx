import React from 'react'
import { useTranslation } from 'react-i18next'

interface HeaderProps {
  onLanguageChange: (lang: string) => void
  theme: 'light' | 'dark'
  onThemeToggle: () => void
  onHomeClick: () => void
}

const Header: React.FC<HeaderProps> = ({ onLanguageChange, theme, onThemeToggle, onHomeClick }) => {
  const { t, i18n } = useTranslation()

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-40 dark:bg-neutral-900">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onHomeClick}
          className="text-2xl font-bold text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
        >
          {t('welcome.title')}
        </button>
        
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onHomeClick}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium border border-neutral-200 text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10" />
            </svg>
            <span>{i18n.language === 'hi' ? 'होम' : 'Home'}</span>
          </button>
          <div className="flex items-center gap-2 bg-neutral-100 rounded-full p-1 dark:bg-neutral-800">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                i18n.language === 'en' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-neutral-800 hover:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              English
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                i18n.language === 'hi' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-neutral-800 hover:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              हिन्दी
            </button>
          </div>
          <button
            onClick={onThemeToggle}
            className="px-3 py-2 rounded-full text-sm font-medium border border-neutral-200 text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 transition-all"
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
