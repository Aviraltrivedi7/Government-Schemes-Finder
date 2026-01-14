import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './lib/i18n'
import WelcomeScreen from './screens/WelcomeScreen'
import ProfileForm from './screens/ProfileForm'
import ResultsScreen from './screens/ResultsScreen'
import SchemeDetails from './screens/SchemeDetails'
import Chatbot from './components/Chatbot'
import Header from './components/Header'
import { supabase } from './lib/supabase'

export type Screen = 'welcome' | 'profile' | 'loading' | 'results' | 'details'

export interface UserProfile {
  age: number
  state: string
  caste_category: string
  annual_income: number
  primary_occupation: string
  gender?: string
  is_student: boolean
  is_farmer: boolean
  is_disabled: boolean
  disability_percentage?: number
}

export interface Scheme {
  id: string
  name: string
  nameHindi: string
  category: string
  categoryHindi: string
  level: string
  benefits: string
  benefitsHindi: string
  eligibility: any
  documents: string[]
  documentsHindi: string[]
  application_process: string
  portal_url: string
  eligibility_score?: number
  eligibility_tier?: string
  match_factors?: string[]
}

function App() {
  const { i18n } = useTranslation()
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome')
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [matchedSchemes, setMatchedSchemes] = useState<Scheme[]>([])
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)
  const [showChat, setShowChat] = useState(false)

  const [savedProfile, setSavedProfile] = useState<UserProfile | null>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const stored = window.localStorage.getItem('userProfile')
      if (stored) {
        const parsed = JSON.parse(stored) as UserProfile
        setSavedProfile(parsed)
      }
    } catch (error) {
      console.error('Error loading saved profile:', error)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const storedLang = window.localStorage.getItem('language')
    if (storedLang === 'hi' || storedLang === 'en') {
      i18n.changeLanguage(storedLang)
      document.documentElement.lang = storedLang === 'hi' ? 'hi-IN' : 'en-IN'
    }
    const storedTheme = window.localStorage.getItem('theme')
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme: 'light' | 'dark' = storedTheme === 'dark' || (!storedTheme && prefersDark) ? 'dark' : 'light'
    setTheme(initialTheme)
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [i18n])

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang)
    document.documentElement.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('language', lang)
    }
  }

  const handleThemeToggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    if (typeof window !== 'undefined') {
      if (next === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      window.localStorage.setItem('theme', next)
    }
  }

  const handleProfileSubmit = async (profile: UserProfile) => {
    setUserProfile(profile)
    setSavedProfile(profile)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('userProfile', JSON.stringify(profile))
      } catch (error) {
        console.error('Error saving profile:', error)
      }
    }
    setCurrentScreen('loading')

    try {
      // 1. Save profile to Supabase (optional, but good for backend implementation)
      // We use anonymous insert as per the RLS policy
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert([profile])

      if (profileError) {
        console.error('Error saving profile:', profileError)
      }

      // 2. Fetch schemes from Supabase
      const { data: schemes, error: schemesError } = await supabase
        .from('schemes')
        .select('*')

      if (schemesError) {
        throw schemesError
      }

      // 3. Transform database results to match Scheme interface
      // Note: database columns are name_hindi, category_hindi etc.
      const transformedSchemes = (schemes || []).map(s => ({
        ...s,
        nameHindi: s.name_hindi,
        categoryHindi: s.category_hindi,
        benefitsHindi: s.benefits_hindi,
        documentsHindi: s.documents_hindi
      }))

      // 4. Calculate match scores locally
      const scoredSchemes = transformedSchemes.map((scheme: any) => {
        const score = calculateEligibilityScore(profile, scheme)
        const tier = getTier(score)
        const matchFactors = getMatchFactors(profile, scheme)

        return {
          ...scheme,
          eligibility_score: score,
          eligibility_tier: tier,
          match_factors: matchFactors
        }
      })

      // 5. Filter and sort
      const eligible = scoredSchemes
        .filter((s: any) => (s.eligibility_score || 0) >= 60)
        .sort((a: any, b: any) => (b.eligibility_score || 0) - (a.eligibility_score || 0))

      setMatchedSchemes(eligible)
      setCurrentScreen('results')
    } catch (error) {
      console.error('Error in profile submit:', error)
      // Fallback to local schemes if database fails (for resilience)
      const response = await fetch('/data/schemes.json')
      const schemesJson = await response.json()

      const scoredSchemes = schemesJson.map((scheme: Scheme) => {
        const score = calculateEligibilityScore(profile, scheme)
        const tier = getTier(score)
        const matchFactors = getMatchFactors(profile, scheme)
        return {
          ...scheme,
          eligibility_score: score,
          eligibility_tier: tier,
          match_factors: matchFactors
        }
      })

      const eligible = scoredSchemes
        .filter((s: Scheme) => (s.eligibility_score || 0) >= 60)
        .sort((a: Scheme, b: Scheme) => (b.eligibility_score || 0) - (a.eligibility_score || 0))

      setMatchedSchemes(eligible)
      setCurrentScreen('results')
    }
  }

  const handleSchemeSelect = (scheme: Scheme) => {
    setSelectedScheme(scheme)
    setCurrentScreen('details')
  }

  const handleBackToResults = () => {
    setCurrentScreen('results')
    setSelectedScheme(null)
  }

  const calculateEligibilityScore = (profile: UserProfile, scheme: Scheme): number => {
    let score = 0
    const weights = {
      age: 15,
      income: 15,
      caste: 20,
      occupation: 25,
      state: 10,
      special_status: 15
    }

    // Age
    if (scheme.eligibility.age_min !== undefined && scheme.eligibility.age_max !== undefined) {
      if (profile.age >= scheme.eligibility.age_min && profile.age <= scheme.eligibility.age_max) {
        score += weights.age
      }
    } else {
      score += weights.age
    }

    // Income
    if (scheme.eligibility.income_max) {
      if (profile.annual_income <= scheme.eligibility.income_max) {
        score += weights.income
      } else if (profile.annual_income <= scheme.eligibility.income_max * 1.1) {
        score += weights.income * 0.7
      }
    } else {
      score += weights.income
    }

    // Caste
    if (scheme.eligibility.caste_categories) {
      if (scheme.eligibility.caste_categories.includes(profile.caste_category)) {
        score += weights.caste
      }
    } else {
      score += weights.caste
    }

    // Occupation
    if (scheme.eligibility.occupations === 'all' ||
      scheme.eligibility.occupations?.includes(profile.primary_occupation)) {
      score += weights.occupation
    }

    // State
    if (scheme.eligibility.states === 'all') {
      score += weights.state
    }

    // Special status
    if (scheme.eligibility.is_student && profile.is_student) score += weights.special_status
    if (scheme.eligibility.is_farmer && profile.is_farmer) score += weights.special_status
    if (scheme.eligibility.is_disabled && profile.is_disabled) score += weights.special_status

    return Math.min(100, Math.round(score))
  }

  const getTier = (score: number): string => {
    if (score >= 85) return 'Tier 1 - Highly Eligible'
    if (score >= 70) return 'Tier 2 - Well Eligible'
    if (score >= 60) return 'Tier 3 - Conditionally Eligible'
    return 'Not Eligible'
  }

  const getMatchFactors = (profile: UserProfile, scheme: Scheme): string[] => {
    const factors: string[] = []

    if (scheme.eligibility.age_min !== undefined && scheme.eligibility.age_max !== undefined) {
      if (profile.age >= scheme.eligibility.age_min && profile.age <= scheme.eligibility.age_max) {
        factors.push('age_match')
      }
    }

    if (scheme.eligibility.income_max && profile.annual_income <= scheme.eligibility.income_max) {
      factors.push('income_match')
    }

    if (scheme.eligibility.caste_categories?.includes(profile.caste_category)) {
      factors.push('caste_match')
    }

    if (scheme.eligibility.occupations === 'all' ||
      scheme.eligibility.occupations?.includes(profile.primary_occupation)) {
      factors.push('occupation_match')
    }

    if (scheme.eligibility.states === 'all') {
      factors.push('state_match')
    }

    if (scheme.eligibility.is_student && profile.is_student) factors.push('student_status')
    if (scheme.eligibility.is_farmer && profile.is_farmer) factors.push('farmer_status')
    if (scheme.eligibility.is_disabled && profile.is_disabled) factors.push('disability_status')

    return factors
  }

  const handleGoHome = () => {
    setCurrentScreen('welcome')
    setSelectedScheme(null)
    setMatchedSchemes([])
    setShowChat(false)
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 dark:text-neutral-50">
      {currentScreen !== 'welcome' && (
        <Header
          onLanguageChange={handleLanguageChange}
          theme={theme}
          onThemeToggle={handleThemeToggle}
          onHomeClick={handleGoHome}
        />
      )}

      <main className="container mx-auto px-4 py-8">
        {currentScreen === 'welcome' && (
          <WelcomeScreen
            onStart={() => setCurrentScreen('profile')}
            onLanguageChange={handleLanguageChange}
          />
        )}

        {currentScreen === 'profile' && (
          <ProfileForm
            onSubmit={handleProfileSubmit}
            onBack={() => setCurrentScreen('welcome')}
            initialProfile={savedProfile || undefined}
          />
        )}

        {currentScreen === 'loading' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-lg text-neutral-800 dark:text-neutral-100">Analyzing eligibility across {matchedSchemes.length > 0 ? matchedSchemes.length + '+ ' : ''}government schemes...</p>
            <p className="text-sm text-neutral-600 mt-2 dark:text-neutral-300">This will take just a moment</p>
          </div>
        )}

        {currentScreen === 'results' && (
          <ResultsScreen
            schemes={matchedSchemes}
            onSchemeSelect={handleSchemeSelect}
            onChatOpen={() => setShowChat(true)}
            onEditProfile={() => setCurrentScreen('profile')}
          />
        )}

        {currentScreen === 'details' && selectedScheme && (
          <SchemeDetails
            scheme={selectedScheme}
            onBack={handleBackToResults}
            userProfile={userProfile}
          />
        )}
      </main>

      {showChat && currentScreen !== 'welcome' && (
        <Chatbot
          onClose={() => setShowChat(false)}
          language={i18n.language}
          userProfile={userProfile}
        />
      )}

      {!showChat && currentScreen !== 'welcome' && currentScreen !== 'loading' && (
        <button
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary-500 text-white rounded-full shadow-xl hover:bg-primary-600 transition-all hover:scale-110 flex items-center justify-center z-50"
          aria-label="Open chat"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      <div className="fixed bottom-4 right-4 text-xs text-neutral-500 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm z-40 dark:bg-neutral-900/80 dark:text-neutral-400">
        MADE BY AVIRAL TRIVEDI
      </div>
    </div>
  )
}

export default App
