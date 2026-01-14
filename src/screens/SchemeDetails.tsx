import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Scheme, UserProfile } from '../App'
import jsPDF from 'jspdf'

interface SchemeDetailsProps {
  scheme: Scheme
  onBack: () => void
  userProfile?: UserProfile | null
}

const SchemeDetails: React.FC<SchemeDetailsProps> = ({ scheme, onBack, userProfile }) => {
  const { t, i18n } = useTranslation()
  const isHindi = i18n.language === 'hi'
  const [insightView, setInsightView] = useState<'chips' | 'paragraph'>('chips')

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

  // Function to mask Aadhaar numbers (show only last 4 digits)
  const maskAadhaar = (text: string): string => {
    // Regex to find Aadhaar patterns (12 digits, with or without spaces/dashes)
    const aadhaarPattern = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g
    return text.replace(aadhaarPattern, (match) => {
      // Extract just the digits
      const digits = match.replace(/[\s-]/g, '')
      // Return masked version: XXXX-XXXX-1234
      return `XXXX-XXXX-${digits.slice(-4)}`
    })
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF()
    const name = isHindi ? scheme.nameHindi : scheme.name
    const benefits = isHindi ? scheme.benefitsHindi : scheme.benefits
    const documents = isHindi ? scheme.documentsHindi : scheme.documents
    
    // Mask any Aadhaar numbers in text
    const maskedBenefits = maskAadhaar(benefits)
    
    doc.setFontSize(18)
    doc.text(name, 20, 20)
    
    doc.setFontSize(14)
    doc.text(t('details.benefits'), 20, 35)
    
    doc.setFontSize(11)
    const splitBenefits = doc.splitTextToSize(maskedBenefits, 170)
    doc.text(splitBenefits, 20, 45)
    
    const yPos = 45 + (splitBenefits.length * 6)
    
    doc.setFontSize(14)
    doc.text(`${t('results.score')}: ${scheme.eligibility_score}/100`, 20, yPos + 10)
    doc.text(scheme.eligibility_tier || '', 20, yPos + 18)
    
    doc.setFontSize(14)
    doc.text(t('details.documents'), 20, yPos + 30)
    
    doc.setFontSize(11)
    documents.forEach((doc_item: string, idx: number) => {
      // Mask Aadhaar in document list (e.g., "Aadhaar Card" remains, but numbers get masked)
      const maskedDoc = maskAadhaar(doc_item)
      doc.text(`${idx + 1}. ${maskedDoc}`, 25, yPos + 40 + (idx * 7))
    })
    
    // Add footer with privacy notice
    doc.setFontSize(8)
    doc.setTextColor(100)
    doc.text('Privacy Notice: Aadhaar numbers are masked for security (XXXX-XXXX-' + '####)', 20, 280)
    
    doc.save(`${scheme.id}-scheme-details.pdf`)
  }

  const handleShareWhatsApp = () => {
    const name = isHindi ? scheme.nameHindi : scheme.name
    const stateName = userProfile?.state

    const text = isHindi
      ? `इस सरकारी योजना को देखें${stateName ? ` (${stateName})` : ''}: ${name}\n\nमिलान स्कोर: ${scheme.eligibility_score}/100\n\nअधिक जानकारी: ${scheme.portal_url}`
      : `Check out this government scheme${stateName ? ` for ${stateName}` : ''}: ${name}\n\nEligibility Score: ${scheme.eligibility_score}/100\n\nLearn more: ${scheme.portal_url}`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <div className="max-w-4xl mx-auto text-neutral-900 dark:text-neutral-50">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary-500 hover:text-primary-600 mb-6 font-medium"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t('details.backToResults')}
      </button>

      <div className="bg-surface rounded-xl shadow-lg overflow-hidden dark:bg-neutral-900 dark:border dark:border-neutral-800">
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">
            {isHindi ? scheme.nameHindi : scheme.name}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              {isHindi ? scheme.categoryHindi : scheme.category}
            </span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              {scheme.level}
            </span>
            <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              Match Score: {scheme.eligibility_score}/100
            </span>
            {scheme.eligibility_tier && (
              <span
                className={
                  scheme.eligibility_tier.startsWith('Tier 1')
                    ? 'px-3 py-1 bg-success-500 text-white rounded-full text-xs font-semibold shadow-sm'
                    : 'px-3 py-1 bg-white/20 rounded-full text-xs font-semibold'
                }
              >
                {t('details.tierLabel')}: {scheme.eligibility_tier}
              </span>
            )}
          </div>
        </div>

        <div className="p-8 space-y-8">
          {scheme.match_factors && scheme.match_factors.length > 0 && (
            <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-700">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                  {t('details.whyThisMatches')}
                </h2>
                <div className="inline-flex items-center rounded-full bg-neutral-100 p-1 text-xs dark:bg-neutral-800">
                  <button
                    type="button"
                    onClick={() => setInsightView('chips')}
                    className={`px-2 py-1 rounded-full ${
                      insightView === 'chips'
                        ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-50'
                        : 'text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {t('details.viewHighlights')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInsightView('paragraph')}
                    className={`px-2 py-1 rounded-full ${
                      insightView === 'paragraph'
                        ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-900 dark:text-neutral-50'
                        : 'text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {t('details.viewParagraph')}
                  </button>
                </div>
              </div>
              {insightView === 'paragraph' ? (
                <p className="text-sm text-neutral-700 mb-3 dark:text-neutral-300">
                  {t('details.matchParagraph', {
                    score: scheme.eligibility_score,
                    reasons: scheme.match_factors
                      .map(factor => getMatchFactorLabel(factor))
                      .join(', ')
                  })}
                </p>
              ) : (
                <p className="text-sm text-neutral-700 mb-3 dark:text-neutral-300">
                  {t('details.matchSummary', { score: scheme.eligibility_score })}
                </p>
              )}
              {insightView === 'chips' && (
                <div className="flex flex-wrap gap-2">
                  {scheme.match_factors.map((factor, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs text-secondary-700 bg-secondary-100 px-2 py-1 rounded dark:bg-secondary-500/10 dark:text-secondary-300"
                    >
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {getMatchFactorLabel(factor)}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4 dark:text-neutral-50">{t('details.benefits')}</h2>
            <p className="text-neutral-700 text-lg leading-relaxed dark:text-neutral-200">
              {isHindi ? scheme.benefitsHindi : scheme.benefits}
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4 dark:text-neutral-50">{t('details.eligibility')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scheme.eligibility.age_min !== undefined && (
                <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg dark:bg-neutral-900 dark:border dark:border-neutral-800">
                  <svg className="w-5 h-5 text-primary-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-neutral-50">Age Range</div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-300">{scheme.eligibility.age_min} - {scheme.eligibility.age_max} years</div>
                  </div>
                </div>
              )}
              {scheme.eligibility.income_max && (
                <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg dark:bg-neutral-900 dark:border dark:border-neutral-800">
                  <svg className="w-5 h-5 text-primary-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-neutral-50">Maximum Income</div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-300">₹{scheme.eligibility.income_max.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4 dark:text-neutral-50">{t('details.documents')}</h2>
            <div className="space-y-2">
              {(isHindi ? scheme.documentsHindi : scheme.documents).map((doc, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-neutral-50 rounded-lg dark:bg-neutral-900 dark:border dark:border-neutral-800">
                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-neutral-700 dark:text-neutral-200">{doc}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4 dark:text-neutral-50">{t('details.howToApply')}</h2>
            <p className="text-neutral-700 mb-4 dark:text-neutral-200">{scheme.application_process}</p>
            <a
              href={scheme.portal_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
            >
              {t('details.applyNow')}
            </a>
          </div>

          <div className="border-t border-neutral-200 pt-6 flex gap-4 dark:border-neutral-800">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 px-6 py-3 bg-neutral-100 text-neutral-900 font-semibold rounded-lg hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('details.downloadPDF')}
            </button>
            <button
              onClick={handleShareWhatsApp}
              className="flex-1 px-6 py-3 bg-success-500 text-white font-semibold rounded-lg hover:bg-success-600 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {t('details.shareWhatsapp')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SchemeDetails
