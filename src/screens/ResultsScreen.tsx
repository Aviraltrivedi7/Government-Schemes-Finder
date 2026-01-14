import React, { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Scheme } from '../App'

interface ResultsScreenProps {
  schemes: Scheme[]
  onSchemeSelect: (scheme: Scheme) => void
  onChatOpen: () => void
  onEditProfile: () => void
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ schemes, onSchemeSelect, onChatOpen, onEditProfile }) => {
  const { t, i18n } = useTranslation()
  const isHindi = i18n.language === 'hi'

  const [minScore, setMinScore] = useState(60)
  const [levelFilter, setLevelFilter] = useState<'all' | 'Central' | 'State'>('all')
  const [sortBy, setSortBy] = useState<'score' | 'name' | 'category'>('score')

  const handleResetFilters = () => {
    setMinScore(60)
    setLevelFilter('all')
    setSortBy('score')
  }

  const filteredSchemes = useMemo(() => {
    return schemes.filter(scheme => {
      const score = scheme.eligibility_score || 0
      const levelMatches = levelFilter === 'all' || scheme.level === levelFilter
      return score >= minScore && levelMatches
    })
  }, [schemes, minScore, levelFilter])

  const sortedSchemes = useMemo(() => {
    const items = [...filteredSchemes]
    if (sortBy === 'score') {
      items.sort((a, b) => (b.eligibility_score || 0) - (a.eligibility_score || 0))
    } else if (sortBy === 'name') {
      items.sort((a, b) => {
        const aName = isHindi ? a.nameHindi : a.name
        const bName = isHindi ? b.nameHindi : b.name
        return aName.localeCompare(bName)
      })
    } else {
      items.sort((a, b) => {
        const aCat = isHindi ? a.categoryHindi : a.category
        const bCat = isHindi ? b.categoryHindi : b.category
        return aCat.localeCompare(bCat)
      })
    }
    return items
  }, [filteredSchemes, sortBy, isHindi])

  const isTopTier = (tier?: string) => {
    return tier?.startsWith('Tier 1') ?? false
  }

  const getTierColor = (score: number) => {
    if (score >= 85) return 'text-secondary-500'
    if (score >= 70) return 'text-info-500'
    if (score >= 60) return 'text-warning-500'
    return 'text-neutral-700 dark:text-neutral-300'
  }

  const getTierBg = (score: number) => {
    if (score >= 85) return 'bg-secondary-100'
    if (score >= 70) return 'bg-info-100'
    if (score >= 60) return 'bg-warning-100'
    return 'bg-neutral-100'
  }

  const topMatches = sortedSchemes.slice(0, 3)
  const additionalMatches = sortedSchemes.slice(3, 8)

  const getMatchFactorLabel = (factor: string) => {
    switch (factor) {
      case 'age_match':
        return t('match.age_match')
      case 'income_match':
        return t('match.income_match')
      case 'caste_match':
        return t('match.caste_match')
      case 'occupation_match':
        return t('match.occupation_match')
      case 'state_match':
        return t('match.state_match')
      case 'student_status':
        return t('match.student_status')
      case 'farmer_status':
        return t('match.farmer_status')
      case 'disability_status':
        return t('match.disability_status')
      default:
        return factor.replace(/_/g, ' ')
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-2 dark:text-neutral-50">
            {t('results.title', { count: sortedSchemes.length })}
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300">
            Based on your profile, we found {sortedSchemes.length} matching schemes
          </p>
        </div>
        <button
          type="button"
          onClick={onEditProfile}
          className="self-start inline-flex items-center gap-2 px-4 py-2 border-2 border-neutral-300 text-neutral-800 font-medium rounded-lg hover:bg-neutral-50 transition-colors dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M4 20h4l9.268-9.268a2 2 0 000-2.828l-2.172-2.172a2 2 0 00-2.828 0L4 16v4z" />
          </svg>
          {t('results.editProfile')}
        </button>
      </div>

      <div className="mb-8 bg-surface rounded-xl shadow-md p-4 flex flex-col md:flex-row md:items-end gap-4 dark:bg-neutral-900 dark:border dark:border-neutral-800">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              {t('results.filtersTitle')}
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-neutral-600 hover:text-primary-500 underline-offset-2 hover:underline dark:text-neutral-300"
            >
              {t('results.resetFilters')}
            </button>
          </div>
          <label className="block text-sm text-neutral-700 mb-1 dark:text-neutral-300">
            {t('results.filterLevel')}
          </label>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value as 'all' | 'Central' | 'State')}
            className="w-full md:w-64 px-3 py-2 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-sm dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
          >
            <option value="all">{t('results.filterLevelAll')}</option>
            <option value="Central">{t('results.filterLevelCentral')}</option>
            <option value="State">{t('results.filterLevelState')}</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm text-neutral-700 mb-2 dark:text-neutral-300">
            {t('results.filterMinScore')}: {minScore}+
          </label>
          <input
            type="range"
            min={60}
            max={100}
            step={5}
            value={minScore}
            onChange={(e) => setMinScore(parseInt(e.target.value))}
            className="w-full accent-primary-500"
          />
          <div className="flex justify-between text-xs text-neutral-500 mt-1 dark:text-neutral-400">
            <span>60</span>
            <span>80</span>
            <span>100</span>
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-sm text-neutral-700 mb-1 dark:text-neutral-300">
            {t('results.sortBy')}
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'score' | 'name' | 'category')}
            className="w-full md:w-64 px-3 py-2 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-sm dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
          >
            <option value="score">{t('results.sortByScore')}</option>
            <option value="name">{t('results.sortByName')}</option>
            <option value="category">{t('results.sortByCategory')}</option>
          </select>
        </div>
      </div>

      {sortedSchemes.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-neutral-200 rounded-full mx-auto mb-6 flex items-center justify-center dark:bg-neutral-800">
            <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('results.noResults')}</h3>
          <button onClick={onChatOpen} className="mt-4 text-primary-500 hover:text-primary-600 font-medium">
            {t('results.needHelp')}
          </button>
        </div>
      )}

      {topMatches.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 dark:text-neutral-50">{t('results.topMatches')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topMatches.map(scheme => (
              <div
                key={scheme.id}
                className="bg-surface rounded-xl shadow-md hover:shadow-xl transition-all p-6 cursor-pointer border-2 border-transparent hover:border-primary-500 dark:bg-neutral-900 dark:border-neutral-800"
                onClick={() => onSchemeSelect(scheme)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-neutral-900 mb-1 dark:text-neutral-50">
                      {isHindi ? scheme.nameHindi : scheme.name}
                    </h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTierBg((scheme.eligibility_score || 0))}`}>
                      {isHindi ? scheme.categoryHindi : scheme.category}
                    </span>
                  </div>
                  <div className="text-right space-y-1">
                    <div className={`text-3xl font-bold ${getTierColor(scheme.eligibility_score || 0)}`}>
                      {scheme.eligibility_score}
                    </div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-300">{t('results.score')}</div>
                    <div className="inline-flex items-center justify-end gap-1">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                        {scheme.level}
                      </span>
                      {isTopTier(scheme.eligibility_tier) && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-secondary-100 text-secondary-700 dark:bg-secondary-500/10 dark:text-secondary-300">
                          {t('results.topTierBadge')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-neutral-700 text-sm mb-4 line-clamp-2 dark:text-neutral-300">
                  {isHindi ? scheme.benefitsHindi : scheme.benefits}
                </p>

                {scheme.match_factors && scheme.match_factors.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-neutral-600 mb-1 dark:text-neutral-300">
                      {t('results.whyThisMatches')}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {scheme.match_factors.slice(0, 3).map((factor, idx) => (
                        <span key={idx} className="inline-flex items-center gap-1 text-xs text-secondary-600 bg-secondary-100 px-2 py-1 rounded dark:bg-secondary-500/10 dark:text-secondary-300">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {getMatchFactorLabel(factor)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button className="w-full mt-4 px-4 py-2 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors">
                  {t('results.viewDetails')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {additionalMatches.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 dark:text-neutral-50">{t('results.additionalSchemes')}</h2>
          <div className="space-y-4">
            {additionalMatches.map(scheme => (
              <div
                key={scheme.id}
                className="bg-surface rounded-lg shadow-sm hover:shadow-md transition-all p-4 cursor-pointer flex items-center justify-between gap-4 dark:bg-neutral-900 dark:border dark:border-neutral-800"
                onClick={() => onSchemeSelect(scheme)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                      {isHindi ? scheme.nameHindi : scheme.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierBg((scheme.eligibility_score || 0))}`}>
                      {isHindi ? scheme.categoryHindi : scheme.category}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 line-clamp-1 dark:text-neutral-300">
                    {isHindi ? scheme.benefitsHindi : scheme.benefits}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getTierColor(scheme.eligibility_score || 0)}`}>
                      {scheme.eligibility_score}
                    </div>
                    {isTopTier(scheme.eligibility_tier) && (
                      <span className="mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-secondary-100 text-secondary-700 dark:bg-secondary-500/10 dark:text-secondary-300">
                        {t('results.topTierBadge')}
                      </span>
                    )}
                  </div>
                  <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ResultsScreen
