import React from 'react'
import { useTranslation } from 'react-i18next'

interface WelcomeScreenProps {
  onStart: () => void
  onLanguageChange: (lang: string) => void
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onLanguageChange }) => {
  const { t, i18n } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-neutral-100 rounded-full p-1 dark:bg-neutral-800">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                i18n.language === 'en' 
                  ? 'bg-primary-500 text-white shadow-md' 
                  : 'text-neutral-800 hover:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              English
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                i18n.language === 'hi' 
                  ? 'bg-primary-500 text-white shadow-md' 
                  : 'text-neutral-800 hover:bg-neutral-200 dark:text-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          
          <h1 className="text-5xl font-bold text-neutral-900 dark:text-neutral-50">
            {t('welcome.title')}
          </h1>
          
          <p className="text-xl text-neutral-600 max-w-lg mx-auto dark:text-neutral-300">
            {t('welcome.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-surface p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow dark:bg-neutral-900 dark:border dark:border-neutral-800">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('welcome.schemes')}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">Comprehensive database</p>
          </div>

          <div className="bg-surface p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow dark:bg-neutral-900 dark:border dark:border-neutral-800">
            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('welcome.coverage')}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">All major schemes</p>
          </div>

          <div className="bg-surface p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow dark:bg-neutral-900 dark:border dark:border-neutral-800">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('welcome.free')}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">Secure and private</p>
          </div>
        </div>

        <button
          onClick={onStart}
          className="px-12 py-4 bg-primary-500 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-primary-600 hover:shadow-lg transform hover:scale-105 transition-all"
        >
          {t('welcome.start')}
        </button>
      </div>
    </div>
  )
}

export default WelcomeScreen
