import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Check, Plus, Sparkles, X } from 'lucide-react'
import { userApi } from '@/api'
import { Button, Card } from '@/components/ui'
import type { SkinType } from '@/types'
import { clsx } from 'clsx'

const SKIN_TYPES: { value: SkinType; label: string; description: string }[] = [
  { value: 'NORMAL', label: 'Normal', description: 'Balanced, not too oily or dry' },
  { value: 'OILY', label: 'Oily', description: 'Often shiny, with visible pores' },
  { value: 'DRY', label: 'Dry', description: 'Can feel tight, flaky, or rough' },
  { value: 'COMBINATION', label: 'Combination', description: 'Oily in some areas, dry in others' },
  { value: 'SENSITIVE', label: 'Sensitive', description: 'Easily irritated or prone to redness' },
]

const GENDERS = ['Woman', 'Man', 'Non-binary', 'Another identity', 'Prefer not to say']
const AGE_RANGES = ['Under 18', '18–24', '25–34', '35–44', '45–54', '55 or older', 'Prefer not to say']
const SKIN_CONDITIONS = ['acne-prone', 'rosacea', 'eczema', 'hyperpigmentation', 'dehydrated', 'aging']
const COMMON_ALLERGENS = [
  'FRAGRANCE',
  'ALCOHOL DENAT.',
  'PARABEN',
  'SODIUM LAURYL SULFATE',
  'PROPYLENE GLYCOL',
  'BENZOYL PEROXIDE',
  'SALICYLIC ACID',
  'RETINOL',
]

const REFERRAL_OPTIONS = [
  'Social media',
  'Search engine',
  'Friend or family',
  'School or university',
  'Other',
]

export function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [skinType, setSkinType] = useState<SkinType | null>(null)
  const [gender, setGender] = useState<string | null>(null)
  const [ageRange, setAgeRange] = useState<string | null>(null)
  const [skinConditions, setSkinConditions] = useState<string[]>([])
  const [allergens, setAllergens] = useState<string[]>([])
  const [newAllergen, setNewAllergen] = useState('')
  const [referralSource, setReferralSource] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const finish = async () => {
    if (!skinType) return
    setSaving(true)
    setError(null)
    try {
      const response = await userApi.updateProfile({
        skinType,
        gender: gender ?? undefined,
        ageRange: ageRange ?? undefined,
        skinConditions,
        allergens,
        referralSource: referralSource ?? undefined,
      })
      localStorage.setItem('skinsight.profile', JSON.stringify(response.data.data))
      queryClient.setQueryData(['profile'], response.data.data)
      navigate('/dashboard')
    } catch {
      setError('We couldn’t save your answers. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const selectClass = (selected: boolean) => clsx(
    'rounded-xl border p-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400',
    selected
      ? 'border-primary-500 bg-primary-50 text-primary-800 ring-1 ring-primary-200'
      : 'border-gray-200 bg-white hover:border-primary-300'
  )

  const toggleCondition = (condition: string) => {
    setSkinConditions((current) => current.includes(condition)
      ? current.filter((item) => item !== condition)
      : [...current, condition])
  }

  const addAllergen = (rawValue: string) => {
    const value = rawValue.trim().toUpperCase()
    if (value.length < 3 || allergens.some((item) => item.toUpperCase() === value)) return
    setAllergens((current) => [...current, value])
    setNewAllergen('')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-100 via-canvas to-white p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-primary-700">Let’s personalize SkinSight</h1>
          <p className="mt-1 text-sm text-gray-500">A few quick questions help us tailor your experience.</p>
        </div>

        <Card className="p-6 sm:p-8">
          <div className="mb-6" aria-label={`Step ${step + 1} of 4`}>
            <div className="mb-2 flex justify-between text-xs font-medium text-gray-500">
              <span>Step {step + 1} of 4</span>
              <span>{['Skin type', 'About you', 'Skin profile', 'How you found us'][step]}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-primary-100">
              <div
                className="h-full rounded-full bg-primary-600 transition-all"
                style={{ width: `${((step + 1) / 4) * 100}%` }}
              />
            </div>
          </div>

          {step === 0 && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900">What’s your skin type?</h2>
              <p className="mb-4 mt-1 text-sm text-gray-500">Choose the option that sounds most like your skin.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {SKIN_TYPES.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={skinType === option.value}
                    onClick={() => setSkinType(option.value)}
                    className={selectClass(skinType === option.value)}
                  >
                    <span className="flex items-center justify-between font-medium">
                      {option.label}
                      {skinType === option.value && <Check className="h-4 w-4" />}
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">{option.description}</span>
                  </button>
                ))}
              </div>
              {!skinType && <p className="mt-3 text-xs text-gray-500">Select one to continue.</p>}
            </section>
          )}

          {step === 1 && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900">A little about you</h2>
              <p className="mb-5 mt-1 text-sm text-gray-500">Both answers are optional and help us understand our community.</p>
              <fieldset>
                <legend className="mb-2 text-sm font-medium text-gray-700">Gender <span className="font-normal text-gray-400">· optional</span></legend>
                <div className="flex flex-wrap gap-2">
                  {GENDERS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={gender === option}
                      onClick={() => setGender(gender === option ? null : option)}
                      className={clsx(
                        'rounded-full border px-3 py-1.5 text-sm transition-colors',
                        gender === option
                          ? 'border-primary-600 bg-primary-600 text-white'
                          : 'border-gray-200 text-gray-600 hover:border-primary-300'
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-6">
                <legend className="mb-2 text-sm font-medium text-gray-700">Age range <span className="font-normal text-gray-400">· optional</span></legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {AGE_RANGES.map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={ageRange === option}
                      onClick={() => setAgeRange(ageRange === option ? null : option)}
                      className={clsx(
                        'rounded-lg border px-2 py-2 text-sm transition-colors',
                        ageRange === option
                          ? 'border-primary-600 bg-primary-600 text-white'
                          : 'border-gray-200 text-gray-600 hover:border-primary-300'
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-7">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Skin conditions</h2>
                <p className="mb-4 mt-1 text-sm text-gray-500">Select any that apply. You can skip this.</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SKIN_CONDITIONS.map((condition) => {
                    const selected = skinConditions.includes(condition)
                    return (
                      <button
                        key={condition}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleCondition(condition)}
                        className={clsx(
                          'rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
                          selected
                            ? 'border-primary-600 bg-primary-600 text-white'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-primary-300'
                        )}
                      >
                        {condition}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900">Personal allergens</h2>
                <p className="mb-4 mt-1 text-sm text-gray-500">
                  Ingredients you know you react to. Matching products will be flagged as AVOID. This is optional.
                </p>
                {allergens.length > 0 && (
                  <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {allergens.map((allergen) => (
                      <div key={allergen} className="flex items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                        <span>{allergen}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${allergen}`}
                          onClick={() => setAllergens((current) => current.filter((item) => item !== allergen))}
                          className="rounded p-1 hover:bg-red-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    value={newAllergen}
                    onChange={(event) => setNewAllergen(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        addAllergen(newAllergen)
                      }
                    }}
                    placeholder="e.g. FRAGRANCE, PARABEN, vitamin C"
                    aria-label="Add a personal allergen"
                    className="input min-w-0 flex-1"
                  />
                  <Button type="button" variant="outline" onClick={() => addAllergen(newAllergen)} disabled={newAllergen.trim().length < 3} className="gap-1">
                    <Plus className="h-4 w-4" /> Add
                  </Button>
                </div>
                <p className="mb-2 mt-5 text-sm font-medium text-gray-700">Common triggers (click to add)</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {COMMON_ALLERGENS.filter((item) => !allergens.includes(item)).map((allergen) => (
                    <button
                      key={allergen}
                      type="button"
                      onClick={() => addAllergen(allergen)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-left text-xs font-medium text-gray-600 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
                    >
                      + {allergen}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {step === 3 && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900">Where did you hear about SkinSight?</h2>
              <p className="mb-4 mt-1 text-sm text-gray-500">This helps us learn how people discover us. This question is optional.</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {REFERRAL_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={referralSource === option}
                    onClick={() => setReferralSource(referralSource === option ? null : option)}
                    className={selectClass(referralSource === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </section>
          )}

          {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <div className="mt-8 flex items-center justify-between gap-3">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            ) : <span />}
            {step < 3 ? (
              <Button
                onClick={() => setStep(step + 1)}
                disabled={step === 0 && !skinType}
                className="gap-2"
              >
                Next <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={finish} loading={saving} className="gap-2">
                Finish <Check className="h-4 w-4" />
              </Button>
            )}
          </div>
        </Card>
        <p className="mt-4 text-center text-xs text-gray-400">Your answers are saved to your profile. You can update your skin type later.</p>
      </div>
    </main>
  )
}
