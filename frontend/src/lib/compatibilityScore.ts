import type { CompatibilityResult } from '@/types'

export function getCompatibilityScore(result: CompatibilityResult): number {
  if (typeof result.score === 'number' && Number.isFinite(result.score)) {
    return Math.max(0, Math.min(100, Math.round(result.score)))
  }

  const penalty = result.conflicts.reduce((total, conflict) => {
    const severityPenalty = {
      LOW: 10,
      MEDIUM: 20,
      HIGH: 35,
    }[conflict.severity]
    return total + severityPenalty
  }, 0)

  return Math.max(0, 100 - penalty)
}
