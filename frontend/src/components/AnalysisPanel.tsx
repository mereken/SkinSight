import { ShieldCheck, TrendingUp, AlertTriangle } from 'lucide-react'
import type { AnalysisResult, FlagType } from '@/types'
import { Badge, ScoreCircle } from '@/components/ui'

const FLAG_LABEL: Record<FlagType, string> = {
  BENEFICIAL: 'Beneficial',
  NEUTRAL: 'Neutral',
  CAUTION: 'Caution',
  AVOID: 'Avoid',
}

export function AnalysisPanel({ result, ingredientCount }: { result: AnalysisResult; ingredientCount: number }) {
  const score = result.safetyScore
  const flagged = result.flaggedIngredients.filter((f) => f.flag !== 'NEUTRAL')

  const scoreLabel = score >= 80 ? 'GREAT' : score >= 60 ? 'GOOD' : score >= 40 ? 'CAUTION' : 'POOR'
  const scoreColor =
    score >= 80 ? 'text-green-700 bg-green-50 border-green-200' :
    score >= 60 ? 'text-blue-700 bg-blue-50 border-blue-200' :
    score >= 40 ? 'text-amber-700 bg-amber-50 border-amber-200' :
                 'text-red-700 bg-red-50 border-red-200'

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row items-center gap-6 p-5 bg-gray-50 rounded-xl">
        <ScoreCircle score={score} label={scoreLabel} />
        <div className="flex flex-col gap-3 flex-1 min-w-0 w-full">
          <div className={`rounded-xl border px-3 py-2 text-sm font-medium ${scoreColor}`}>
            Personalized safety score based on your profile and this product’s ingredients.
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
            {ingredientCount === 0
              ? 'No ingredients are listed in SkinSight’s catalog for this product. The score cannot assess product safety.'
              : `${ingredientCount} catalog-listed ingredients assessed. SkinSight’s ingredient data may be incomplete or differ from the current package label; check the full label. This score is not a guarantee of safety.`}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 flex-1">
        {result.topBeneficials.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Key actives
            </p>
            <div className="flex flex-wrap gap-1.5">
              {result.topBeneficials.map((name) => (
                <span key={name} className="badge-beneficial">{name}</span>
              ))}
            </div>
          </div>
        )}
        {result.topRisks.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-red-700 uppercase tracking-wide mb-1.5 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> Watch out for
            </p>
            <div className="flex flex-wrap gap-1.5">
              {result.topRisks.map((name) => (
                <span key={name} className="badge-avoid">{name}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Flagged ingredient list */}
      {flagged.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-primary-500" /> Ingredient breakdown
          </h4>
          <div className="flex flex-col gap-2">
            {flagged.map((fi) => (
              <div
                key={fi.ingredientId}
                className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 bg-white"
              >
                <Badge variant={fi.flag.toLowerCase() as any}>
                  {FLAG_LABEL[fi.flag]}
                </Badge>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {fi.commonName ?? fi.inciName}
                  </p>
                  <p className="text-xs text-gray-500">{fi.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
