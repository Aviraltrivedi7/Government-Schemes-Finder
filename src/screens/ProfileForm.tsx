import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { UserProfile } from '../App'

interface ProfileFormProps {
  onSubmit: (profile: UserProfile) => void
  onBack: () => void
  initialProfile?: UserProfile
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onSubmit, onBack, initialProfile }) => {
  const { t } = useTranslation()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<Partial<UserProfile>>(
    initialProfile
      ? { ...initialProfile }
      : {
          is_student: false,
          is_farmer: false,
          is_disabled: false
        }
  )

  const states = [
    { code: 'AP', name: 'Andhra Pradesh' },
    { code: 'AR', name: 'Arunachal Pradesh' },
    { code: 'AS', name: 'Assam' },
    { code: 'BR', name: 'Bihar' },
    { code: 'CT', name: 'Chhattisgarh' },
    { code: 'GA', name: 'Goa' },
    { code: 'GJ', name: 'Gujarat' },
    { code: 'HR', name: 'Haryana' },
    { code: 'HP', name: 'Himachal Pradesh' },
    { code: 'JK', name: 'Jammu and Kashmir' },
    { code: 'JH', name: 'Jharkhand' },
    { code: 'KA', name: 'Karnataka' },
    { code: 'KL', name: 'Kerala' },
    { code: 'MP', name: 'Madhya Pradesh' },
    { code: 'MH', name: 'Maharashtra' },
    { code: 'MN', name: 'Manipur' },
    { code: 'ML', name: 'Meghalaya' },
    { code: 'MZ', name: 'Mizoram' },
    { code: 'NL', name: 'Nagaland' },
    { code: 'OR', name: 'Odisha' },
    { code: 'PB', name: 'Punjab' },
    { code: 'RJ', name: 'Rajasthan' },
    { code: 'SK', name: 'Sikkim' },
    { code: 'TN', name: 'Tamil Nadu' },
    { code: 'TG', name: 'Telangana' },
    { code: 'TR', name: 'Tripura' },
    { code: 'UT', name: 'Uttarakhand' },
    { code: 'UP', name: 'Uttar Pradesh' },
    { code: 'WB', name: 'West Bengal' },
    { code: 'AN', name: 'Andaman and Nicobar Islands' },
    { code: 'CH', name: 'Chandigarh' },
    { code: 'DN', name: 'Dadra and Nagar Haveli' },
    { code: 'DD', name: 'Daman and Diu' },
    { code: 'DL', name: 'Delhi' },
    { code: 'LD', name: 'Lakshadweep' },
    { code: 'PY', name: 'Puducherry' }
  ]
  const casteCategories = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other']
  const occupations = ['Farmer', 'Student', 'Unemployed', 'Employee', 'Business Owner', 'Housewife', 'Retired', 'Self-Employed', 'Government Employee', 'Other']

  const handleNext = () => {
    setStep(step + 1)
  }

  const handleBack = () => {
    if (step === 1) {
      onBack()
    } else {
      setStep(step - 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.age && formData.state && formData.caste_category && formData.annual_income !== undefined && formData.primary_occupation) {
      onSubmit(formData as UserProfile)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface rounded-xl shadow-lg p-8 dark:bg-neutral-900 dark:border dark:border-neutral-800">
        <h2 className="text-3xl font-bold text-neutral-900 mb-6 dark:text-neutral-50">{t('profile.title')}</h2>
        
        {initialProfile && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-primary-50 px-4 py-3 text-sm text-primary-800 dark:bg-primary-500/10 dark:text-primary-200">
            <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.5a.75.75 0 00-1.5 0V9a.75.75 0 00.356.638l2.5 1.5a.75.75 0 10.769-1.276L10.75 8.56V6.5z" clipRule="evenodd" />
            </svg>
            <span>{t('profile.loadedSaved')}</span>
          </div>
        )}
        
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map(num => (
              <div key={num} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  step >= num ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300'
                }`}>
                  {num}
                </div>
                {num < 3 && <div className={`flex-1 h-1 mx-2 ${step > num ? 'bg-primary-500' : 'bg-neutral-200 dark:bg-neutral-800'}`}></div>}
              </div>
            ))}
          </div>
          <p className="text-sm text-neutral-600 text-center dark:text-neutral-300">
            {t('profile.step', { current: step, total: 3, name: step === 1 ? t('profile.basicInfo') : step === 2 ? t('profile.categoryInfo') : t('profile.specialStatus') })}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <>
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.age')}</label>
                <input
                  type="number"
                  value={formData.age || ''}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                  placeholder={t('profile.ageHelper')}
                  required
                  min="0"
                  max="120"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.state')}</label>
                <select
                  value={formData.state || ''}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                  required
                >
                  <option value="">{t('profile.stateHelper')}</option>
                  {states.map((state) => (
                    <option key={state.code} value={state.name}>
                      {state.name} ({state.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.gender')}</label>
                <select
                  value={formData.gender || ''}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                >
                  <option value="">Select gender</option>
                  <option value="Male">{t('gender.male')}</option>
                  <option value="Female">{t('gender.female')}</option>
                  <option value="Other">{t('gender.other')}</option>
                </select>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.caste')}</label>
                <select
                  value={formData.caste_category || ''}
                  onChange={(e) => setFormData({ ...formData, caste_category: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                  required
                >
                  <option value="">Select category</option>
                  {casteCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.income')}</label>
                <input
                  type="number"
                  value={formData.annual_income || ''}
                  onChange={(e) => setFormData({ ...formData, annual_income: parseFloat(e.target.value) })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                  placeholder={t('profile.incomeHelper')}
                  required
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.occupation')}</label>
                <select
                  value={formData.primary_occupation || ''}
                  onChange={(e) => setFormData({ ...formData, primary_occupation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                  required
                >
                  <option value="">Select occupation</option>
                  {occupations.map(occ => (
                    <option key={occ} value={occ}>{t(`occupation.${occ.toLowerCase().replace(/\s+/g, '')}`)}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors dark:border-neutral-700 dark:hover:bg-neutral-900">
                  <input
                    type="checkbox"
                    checked={formData.is_student || false}
                    onChange={(e) => setFormData({ ...formData, is_student: e.target.checked })}
                    className="w-5 h-5 text-primary-500 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-base font-medium text-neutral-900 dark:text-neutral-50">{t('profile.student')}</span>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors dark:border-neutral-700 dark:hover:bg-neutral-900">
                  <input
                    type="checkbox"
                    checked={formData.is_farmer || false}
                    onChange={(e) => setFormData({ ...formData, is_farmer: e.target.checked })}
                    className="w-5 h-5 text-primary-500 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-base font-medium text-neutral-900 dark:text-neutral-50">{t('profile.farmer')}</span>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50 transition-colors dark:border-neutral-700 dark:hover:bg-neutral-900">
                  <input
                    type="checkbox"
                    checked={formData.is_disabled || false}
                    onChange={(e) => setFormData({ ...formData, is_disabled: e.target.checked })}
                    className="w-5 h-5 text-primary-500 rounded focus:ring-2 focus:ring-primary-500"
                  />
                  <span className="text-base font-medium text-neutral-900 dark:text-neutral-50">{t('profile.disabled')}</span>
                </label>

                {formData.is_disabled && (
                  <div>
                    <label className="block text-sm font-semibold text-neutral-900 mb-2 dark:text-neutral-50">{t('profile.disabilityPercent')}</label>
                    <input
                      type="number"
                      value={formData.disability_percentage || ''}
                      onChange={(e) => setFormData({ ...formData, disability_percentage: parseInt(e.target.value) })}
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-base dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-50"
                      min="0"
                      max="100"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 px-6 py-3 border-2 border-neutral-300 text-neutral-700 font-semibold rounded-lg hover:bg-neutral-50 transition-colors dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
            >
              {t('profile.back')}
            </button>
            
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 px-6 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
              >
                {t('profile.next')}
              </button>
            ) : (
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
              >
                {t('profile.submit')}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProfileForm
