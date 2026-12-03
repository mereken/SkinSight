import { useEffect, useState } from 'react'
import { User, Save, X, Plus, Pencil, Check } from 'lucide-react'
import { useProfile } from '@/hooks/useAuth'
import { userApi } from '@/api'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Card, Spinner } from '@/components/ui'
import type { SkinType } from '@/types'
import { clsx } from 'clsx'

const SKIN_TYPES: { value: SkinType; label: string; desc: string }[] = [
  { value: 'NORMAL',      label: 'Normal',      desc: 'Balanced, not too oily or dry' },
  { value: 'OILY',        label: 'Oily',        desc: 'Shiny, enlarged pores' },
  { value: 'DRY',         label: 'Dry',         desc: 'Tight, flaky, rough texture' },
  { value: 'COMBINATION', label: 'Combination', desc: 'Oily T-zone, dry cheeks' },
  { value: 'SENSITIVE',   label: 'Sensitive',   desc: 'Easily irritated, prone to redness' },
]

const CONDITIONS = ['acne-prone', 'rosacea', 'eczema', 'hyperpigmentation', 'dehydrated', 'aging']
const GENDERS = ['Woman', 'Man', 'Non-binary', 'Another identity', 'Prefer not to say']
const AGE_RANGES = ['Under 18', '18–24', '25–34', '35–44', '45–54', '55 or older', 'Prefer not to say']

const COMMON_ALLERGENS: { name: string; hint: string }[] = [
  { name: 'FRAGRANCE',             hint: 'Added scent (also listed as "Parfum"). One of the most common causes of contact allergy.' },
  { name: 'ALCOHOL DENAT.',        hint: 'Drying solvent alcohol. Can irritate and dry out sensitive skin.' },
  { name: 'PARABEN',               hint: 'Preservative group (methylparaben, propylparaben…). Typing PARABEN flags all of them.' },
  { name: 'SODIUM LAURYL SULFATE', hint: 'SLS, a strong cleansing agent that can strip the skin barrier.' },
  { name: 'PROPYLENE GLYCOL',      hint: 'Humectant and solvent. Can irritate sensitive skin.' },
  { name: 'BENZOYL PEROXIDE',      hint: 'Acne treatment. Can cause dryness, redness and peeling.' },
  { name: 'SALICYLIC ACID',        hint: 'BHA exfoliant. People sensitive to salicylates (like aspirin) may react.' },
  { name: 'RETINOL',               hint: 'Vitamin A derivative. Can cause irritation and sun sensitivity.' },
]

export function ProfilePage() {
  const qc = useQueryClient()
  const { data: profile, isLoading } = useProfile()

  const [skinType, setSkinType] = useState<SkinType | null>(null)
  const [gender, setGender] = useState<string | null>(null)
  const [ageRange, setAgeRange] = useState<string | null>(null)
  const [conditions, setConditions] = useState<string[]>([])
  const [allergens, setAllergens] = useState<string[]>([])
  const [newAllergen, setNewAllergen] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [editingAbout, setEditingAbout] = useState(false)
  const [aboutSaving, setAboutSaving] = useState(false)
  const [aboutError, setAboutError] = useState<string | null>(null)

  useEffect(() => {
    if (profile) {
      setSkinType(profile.skinType)
      setGender(profile.gender ?? null)
      setAgeRange(profile.ageRange ?? null)
      setConditions(profile.skinConditions ?? [])
      setAllergens(profile.allergens ?? [])
    }
  }, [profile])

  const toggleCondition = (c: string) =>
    setConditions((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c])

const addAllergenValue = (raw: string) => {
  const val = raw.trim().toUpperCase()
  if (val.length >= 3 && !allergens.includes(val)) {
    setAllergens((prev) => [...prev, val])
  }
}

const addAllergen = () => {
  addAllergenValue(newAllergen)
  setNewAllergen('')
}

// подсказка, пока пользователь печатает
const typedHint = newAllergen.trim()
  ? COMMON_ALLERGENS.find((a) => a.name.includes(newAllergen.trim().toUpperCase()))
  : undefined

  const save = async () => {
    setSaving(true)
    const response = await userApi.updateProfile({
      skinType: skinType ?? undefined,
      gender: gender ?? undefined,
      ageRange: ageRange ?? undefined,
      skinConditions: conditions,
      allergens,
    })
    localStorage.setItem('skinsight.profile', JSON.stringify(response.data.data))
    qc.setQueryData(['profile'], response.data.data)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const saveAbout = async () => {
    setAboutSaving(true)
    setAboutError(null)
    try {
      const response = await userApi.updateProfile({
        gender: gender ?? undefined,
        ageRange: ageRange ?? undefined,
      })
      localStorage.setItem('skinsight.profile', JSON.stringify(response.data.data))
      qc.setQueryData(['profile'], response.data.data)
      setEditingAbout(false)
    } catch {
      setAboutError('Could not save these details. Please try again.')
    } finally {
      setAboutSaving(false)
    }
  }

  const cancelAboutEdit = () => {
    setGender(profile?.gender ?? null)
    setAgeRange(profile?.ageRange ?? null)
    setAboutError(null)
    setEditingAbout(false)
  }

  if (isLoading) return <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>

  return (
    <div className="grid gap-5 pb-8 lg:grid-cols-2">
      <header className="personal-cover lg:col-span-2">
        <div className="min-w-0">
          <h1 className="personal-title">Your <em>profile.</em></h1>
          <p className="mt-3 break-words text-sm text-slate-300">{profile?.email}</p>
        </div>
        <User aria-hidden="true" className="h-12 w-12 shrink-0 rounded-2xl bg-white/10 p-3 text-primary-200 sm:h-16 sm:w-16 sm:p-4" />
      </header>
      <Card>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-primary-900">About you</h2>
            <p className="mt-1 text-sm text-gray-500">Optional details from your sign-up.</p>
          </div>
          {!editingAbout && (
            <button
              type="button"
              aria-label="Edit age and gender"
              title="Edit"
              onClick={() => setEditingAbout(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
            >
              <Pencil className="h-4 w-4" />
            </button>
          )}
        </div>
        {editingAbout ? (
          <div className="space-y-5">
            <fieldset>
              <legend className="mb-2 text-sm font-medium text-gray-700">Gender</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {GENDERS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={gender === option}
                    onClick={() => setGender(option)}
                    className={clsx(
                      'rounded-lg border px-3 py-2 text-sm transition-colors',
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
            <fieldset>
              <legend className="mb-2 text-sm font-medium text-gray-700">Age range</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {AGE_RANGES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={ageRange === option}
                    onClick={() => setAgeRange(option)}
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
            {aboutError && <p role="alert" className="text-sm text-red-700">{aboutError}</p>}
            <div className="flex gap-2">
              <Button onClick={saveAbout} loading={aboutSaving} className="gap-2">
                <Check className="h-4 w-4" /> Save
              </Button>
              <Button variant="outline" onClick={cancelAboutEdit} disabled={aboutSaving}>Cancel</Button>
            </div>
          </div>
        ) : (
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">Gender</dt>
              <dd className="mt-1 text-sm font-medium text-gray-800">{profile?.gender || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">Age range</dt>
              <dd className="mt-1 text-sm font-medium text-gray-800">{profile?.ageRange || 'Not provided'}</dd>
            </div>
          </dl>
        )}
      </Card>

      {/* Skin type */}
      <Card>
        <h2 className="text-xl font-semibold tracking-tight text-primary-900 mb-4">Skin type</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SKIN_TYPES.map((st) => (
            <button
              key={st.value}
              aria-pressed={skinType === st.value}
              onClick={() => setSkinType(st.value)}
              className={clsx(
                'p-3 rounded-xl border-2 text-left transition-all',

                skinType === st.value ? 'border-primary-600 bg-primary-50' : 'border-gray-200 bg-white hover:border-primary-300'
              )}
            >
              <p className="font-medium text-sm text-gray-900">{st.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{st.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Skin conditions */}
      <Card>
        <h2 className="text-xl font-semibold tracking-tight text-primary-900 mb-4">Skin conditions</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CONDITIONS.map((c) => (
            <button
              key={c}
              aria-pressed={conditions.includes(c)}
              onClick={() => toggleCondition(c)}
              className={clsx(
                'px-3 py-1.5 rounded-full text-sm font-medium border transition-all',
                conditions.includes(c)
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300'
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      {/* Allergens */}
{/* Allergens */}
<Card>
  <h2 className="text-xl font-semibold tracking-tight text-primary-900 mb-1">Personal allergens</h2>
  <p className="text-xs text-gray-500 mb-4">
    Ingredients you know you react to. Any product containing a match will be flagged as AVOID.
    You can type a full or partial name (e.g. PARABEN, FRAGRANCE, vitamin C).
  </p>
  <div className="flex flex-wrap gap-2 mb-3">
    {allergens.map((a) => (
      <span
        key={a}
        title={COMMON_ALLERGENS.find((c) => c.name === a)?.hint}
        className="flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full text-xs font-medium"
      >
        {a}
        <button aria-label={`Remove ${a}`} onClick={() => setAllergens((prev) => prev.filter((x) => x !== a))}>
          <X className="w-3 h-3 hover:text-red-900" />
        </button>
      </span>
    ))}
  </div>
  <div className="flex gap-2">
    <input
      value={newAllergen}
      onChange={(e) => setNewAllergen(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && addAllergen()}
      placeholder="e.g. FRAGRANCE, PARABEN, vitamin C"
      aria-label="Add a personal allergen"
      className="input min-w-0 flex-1 text-sm"
    />
    <Button variant="outline" onClick={addAllergen} className="gap-1 shrink-0">
      <Plus className="w-4 h-4" /> Add
    </Button>
  </div>

  {typedHint && (
    <p className="text-xs text-gray-500 mt-2">
      <span className="font-medium text-gray-700">{typedHint.name}</span> — {typedHint.hint}
    </p>
  )}

  <p className="text-xs font-medium text-gray-700 mt-4 mb-2">Common triggers (click to add)</p>
  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
    {COMMON_ALLERGENS.filter((a) => !allergens.includes(a.name)).map((a) => (
      <button
        key={a.name}
        type="button"
        title={a.hint}
        onClick={() => addAllergenValue(a.name)}
        className="px-2.5 py-1 rounded-full text-xs border border-gray-200 text-gray-600 hover:border-primary-300 hover:text-primary-700 transition"
      >
        + {a.name}
      </button>
    ))}
  </div>
</Card>

      {/* Save */}
      <div className="flex items-center gap-3 lg:col-span-2">
        <Button onClick={save} loading={saving} className="gap-2">
          <Save className="w-4 h-4" /> Save profile
        </Button>
        {saved && <p className="text-sm text-green-600 font-medium">✓ Saved!</p>}
      </div>
    </div>
  )
}
