import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQueries, useQueryClient } from '@tanstack/react-query'
import { FlaskConical, GitCompare, Heart, Clock, ChevronRight, GripVertical, Trash2 } from 'lucide-react'
import { useProfile, useFavorites } from '@/hooks/useAuth'
import { useAnalysisHistory } from '@/hooks/useProducts'
import { Card, ScoreCircle, Spinner } from '@/components/ui'
import { useAuthStore } from '@/store/authStore'
import { compatibilityApi, userApi } from '@/api'
import { getCompatibilityScore } from '@/lib/compatibilityScore'
import type { ProductSummary } from '@/types'
import { ProductPhoto } from '@/components/products/ProductPhoto'

const ROUTINES = ['Morning', 'Night', 'Everyday'] as const
type RoutineName = (typeof ROUTINES)[number]
type RoutineAssignments = Record<number, RoutineName>

function formatCategory(category: string) {
  return category
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function getRoutineStep(category: string | null) {
  switch (category?.toUpperCase()) {
    case 'CLEANSER': return '1-Cleanse'
    case 'TONER': return '2-Tone'
    case 'SERUM':
    case 'EXFOLIANT': return '3-Treat'
    case 'MOISTURIZER': return '4-Moisturize'
    case 'SUNSCREEN': return '5-Protect'
    default: return 'Step unassigned'
  }
}

function readRoutineAssignments(storageKey: string): RoutineAssignments {
  const saved = localStorage.getItem(storageKey)
  if (!saved) return {}

  try {
    const assignments: unknown = JSON.parse(saved)
    if (!assignments || typeof assignments !== 'object' || Array.isArray(assignments)) {
      throw new Error('Saved routine assignments are not an object.')
    }

    return Object.fromEntries(
      Object.entries(assignments).filter((entry): entry is [string, RoutineName] =>
        ROUTINES.includes(entry[1] as RoutineName)
      )
    ) as RoutineAssignments
  } catch (error) {
    console.warn('Could not restore saved routine assignments.', error)
    localStorage.removeItem(storageKey)
    return {}
  }
}

function RoutineProduct({
  product,
  routine,
  onMove,
  onDelete,
  deleting,
}: {
  product: ProductSummary
  routine: RoutineName | ''
  onMove: (productId: number, routine: RoutineName | '') => void
  onDelete: (product: ProductSummary) => void
  deleting: boolean
}) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', String(product.id))
        event.dataTransfer.effectAllowed = 'move'
      }}
      className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-3"
    >
      <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-gray-300" aria-hidden="true" />
      <Link to={`/products/${product.id}`} className="flex min-w-0 basis-[calc(100%-2rem)] items-center gap-3 sm:flex-1">
        <ProductPhoto product={product} className="h-16 w-16 shrink-0 rounded-xl bg-white p-1" />
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-gray-900">{product.name}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            {product.brand && <span className="truncate text-xs text-gray-400">{product.brand}</span>}
            {product.category && (
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                {formatCategory(product.category)}
              </span>
            )}
            {product.category && (
              <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-700">
                {getRoutineStep(product.category)}
              </span>
            )}
          </div>
        </div>
      </Link>
      <label className="sr-only" htmlFor={`routine-${product.id}`}>Move {product.name} to a routine</label>
      <select
        id={`routine-${product.id}`}
        value={routine}
        onChange={(event) => onMove(product.id, event.target.value as RoutineName | '')}
        className="max-w-28 rounded-md border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-600"
      >
        <option value="">Unassigned</option>
        {ROUTINES.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
      <button
        type="button"
        onClick={() => onDelete(product)}
        disabled={deleting}
        aria-label={`Delete ${product.name} from the shelf and favorites`}
        title="Delete from shelf and favorites"
        className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
      >
        {deleting ? <Spinner className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
      </button>
    </div>
  )
}

export function DashboardPage() {
  const queryClient = useQueryClient()
  const { data: profile } = useProfile()
  const { data: favorites, isLoading: favLoading } = useFavorites(true)
  const { data: history, isLoading: histLoading } = useAnalysisHistory(0)
  const userId = useAuthStore((state) => state.user?.id)
  const storageKey = `skinsight.routine-assignments.${userId ?? 'guest'}`
  const [routineAssignments, setRoutineAssignments] = useState<RoutineAssignments>(() => readRoutineAssignments(storageKey))
  const [loadedStorageKey, setLoadedStorageKey] = useState(storageKey)
  const [deletingProductId, setDeletingProductId] = useState<number | null>(null)
  const [shelfError, setShelfError] = useState<string | null>(null)

  const recentHistory = history?.content.slice(0, 3) ?? []
  const favoriteProducts = favorites ?? []
  const routineProducts = ROUTINES.map((routine) =>
    favoriteProducts.filter((product) => routineAssignments[product.id] === routine)
  )
  const routineChecks = useQueries({
    queries: ROUTINES.map((routine, index) => {
      const productIds = routineProducts[index].map((product) => product.id)
      return {
        queryKey: ['routine-compatibility', routine, productIds],
        queryFn: () => compatibilityApi.check(productIds).then((response) => response.data.data),
        enabled: productIds.length >= 2,
      }
    }),
  })

  useEffect(() => {
    setRoutineAssignments(readRoutineAssignments(storageKey))
    setLoadedStorageKey(storageKey)
  }, [storageKey])

  useEffect(() => {
    if (loadedStorageKey === storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(routineAssignments))
    }
  }, [loadedStorageKey, routineAssignments, storageKey])

  const moveProduct = (productId: number, routine: RoutineName | '') => {
    setRoutineAssignments((current) => {
      const next = { ...current }
      if (routine) next[productId] = routine
      else delete next[productId]
      return next
    })
  }

  const deleteProduct = async (product: ProductSummary) => {
    setShelfError(null)
    setDeletingProductId(product.id)
    try {
      await userApi.removeFavorite(product.id)
      setRoutineAssignments((current) => {
        const next = { ...current }
        delete next[product.id]
        return next
      })
      await queryClient.invalidateQueries({ queryKey: ['favorites'] })
    } catch (error) {
      setShelfError(error instanceof Error ? error.message : `Could not delete ${product.name} from your shelf.`)
    } finally {
      setDeletingProductId(null)
    }
  }

  const clearRoutine = (routine: RoutineName) => {
    setRoutineAssignments((current) => Object.fromEntries(
      Object.entries(current).filter(([, assignedRoutine]) => assignedRoutine !== routine)
    ))
  }

  const handleDrop = (event: React.DragEvent, routine: RoutineName | '') => {
    event.preventDefault()
    const productId = Number(event.dataTransfer.getData('text/plain'))
    if (favoriteProducts.some((product) => product.id === productId)) {
      moveProduct(productId, routine)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="personal-cover">
        <div>
        <h1 className="personal-title">My <em>routine.</em></h1>
        <p className="mt-3 text-sm text-slate-300">
          {profile?.skinType
            ? `Skin type: ${profile.skinType.toLowerCase()} · ${favorites?.length ?? 0} active products in your routine.`
            : 'Set your skin type and build a safe daily routine.'}
        </p>
        {!profile?.skinType && (
          <Link to="/profile" className="mt-2 inline-block text-sm font-medium text-primary-200 underline">
            Set skin type →
          </Link>
        )}
        </div>
        <Heart aria-hidden="true" className="h-12 w-12 shrink-0 rounded-2xl bg-white/10 p-3 text-primary-200 sm:h-16 sm:w-16 sm:p-4" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/products', icon: <FlaskConical className="w-5 h-5" />, label: 'Analyze a product', desc: 'Search and analyze ingredients' },
          { to: '/compatibility', icon: <GitCompare className="w-5 h-5" />, label: 'Check compatibility', desc: 'Compare two products' },
          { to: '/profile', icon: <Heart className="w-5 h-5" />, label: 'Update profile', desc: 'Skin type & allergens' },
        ].map((a) => (
          <Link key={a.to} to={a.to} className="card p-4 flex items-center gap-3 hover:shadow-md hover:border-primary-100 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              {a.icon}
            </div>
            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">{a.label}</p>
              <p className="text-xs text-gray-500">{a.desc}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary-400 transition-colors shrink-0" />
          </Link>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-primary-900">
              <Heart className="w-4 h-4 text-primary-500" /> Product shelf
            </h2>
          </div>
          {favLoading ? (
            <div className="flex justify-center py-6"><Spinner className="w-5 h-5" /></div>
          ) : favoriteProducts.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">
              Your routine is empty.{' '}
              <Link to="/products" className="text-primary-600 hover:underline">Browse products</Link>
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-xs text-gray-500">Drag products into a routine, or use each product’s menu to assign it.</p>
              {shelfError && <p role="alert" className="text-sm text-red-700">{shelfError}</p>}
              <div
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, '')}
                className="flex flex-col gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Unassigned products</h3>
                {favoriteProducts.filter((product) => !routineAssignments[product.id]).length === 0 ? (
                  <p className="py-2 text-center text-xs text-gray-400">All products have a routine.</p>
                ) : favoriteProducts
                  .filter((product) => !routineAssignments[product.id])
                  .map((product) => (
                    <RoutineProduct
                      key={product.id}
                      product={product}
                      routine=""
                      onMove={moveProduct}
                      onDelete={deleteProduct}
                      deleting={deletingProductId === product.id}
                    />
                  ))}
              </div>
              <div className="grid grid-cols-1 gap-3">
                {ROUTINES.map((routine, index) => {
                  const products = routineProducts[index]
                  const compatibility = routineChecks[index]
                  return (
                    <section
                      key={routine}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => handleDrop(event, routine)}
                      aria-label={`${routine} routine drop zone`}
                      className={`flex flex-col gap-3 rounded-2xl border border-white/80 p-3 sm:p-4 ${routine === 'Morning' ? 'bg-[#e6ecff]' : routine === 'Night' ? 'bg-[#efe8fc]' : 'bg-[#ffebe2]'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-2xl italic text-primary-900">{routine}</h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs text-gray-400">{products.length} products</span>
                          {products.length > 0 && (
                            <button
                              type="button"
                              onClick={() => clearRoutine(routine)}
                              className="rounded-md px-2 py-1 text-xs font-medium text-gray-500 hover:bg-white hover:text-red-600"
                            >
                              Clear routine
                            </button>
                          )}
                          {products.length >= 2 && (
                            compatibility.isLoading ? (
                              <Spinner className="h-4 w-4" />
                            ) : compatibility.isError ? (
                              <span role="alert" className="text-xs text-red-600">Rating unavailable</span>
                            ) : compatibility.data ? (
                              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-primary-700">
                                Compatibility {getCompatibilityScore(compatibility.data)}/100
                              </span>
                            ) : null
                          )}
                        </div>
                      </div>
                      {products.length === 0 ? (
                        <p className="rounded-lg border border-dashed border-primary-200 py-4 text-center text-xs text-gray-400">
                          Drop products here
                        </p>
                      ) : products.map((product) => (
                        <RoutineProduct
                          key={product.id}
                          product={product}
                          routine={routine}
                          onMove={moveProduct}
                          onDelete={deleteProduct}
                          deleting={deletingProductId === product.id}
                        />
                      ))}
                      {products.length === 1 && (
                        <p className="text-xs text-gray-400">Add another product to see this routine’s compatibility rating.</p>
                      )}
                    </section>
                  )
                })}
              </div>
            </div>
          )}
        </Card>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-primary-900">
              <Clock className="w-4 h-4 text-primary-500" /> Recent analyses
            </h2>
            <Link to="/history" className="text-xs text-primary-600 hover:underline">See all</Link>
          </div>
          {histLoading ? (
            <div className="flex justify-center py-6"><Spinner className="w-5 h-5" /></div>
          ) : recentHistory.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No analyses yet. Try analyzing a product!</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentHistory.map((r) => (
                <Link
                  key={r.productId}
                  to={`/products/${r.productId}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ScoreCircle score={r.safetyScore} label={r.scoreLabel} />
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{r.productName}</p>
                    {r.topRisks.length > 0 && (
                      <p className="text-xs text-red-500 truncate">⚠ {r.topRisks.join(', ')}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
