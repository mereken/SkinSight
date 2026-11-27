import { useDeferredValue, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GitCompare, Search, X } from 'lucide-react'
import { useCompatibility, useProduct, useProducts } from '@/hooks/useProducts'
import { ProductPhoto } from '@/components/products/ProductPhoto'
import { Button, Card, Empty, ScoreCircle, Spinner } from '@/components/ui'
import { getCompatibilityScore } from '@/lib/compatibilityScore'
import type { CompatibilityResult, SaferSwapResult, ProductSummary } from '@/types'
import { compatibilityApi } from '@/api'
import { trackTelemetry } from '@/lib/telemetry'
import { clsx } from 'clsx'

const SEVERITY_COLOR = {
  LOW:    'border-l-yellow-300 bg-yellow-50',
  MEDIUM: 'border-l-orange-400 bg-orange-50',
  HIGH:   'border-l-red-500 bg-red-50',
}
const SEVERITY_BADGE = {
  LOW:    'bg-yellow-100 text-yellow-800',
  MEDIUM: 'bg-orange-100 text-orange-800',
  HIGH:   'bg-red-100 text-red-800',
}

const COMPATIBILITY_PRODUCTS_KEY = 'skinsight.compatibility.products'

function getSavedProducts(): ProductSummary[] {
  const saved = localStorage.getItem(COMPATIBILITY_PRODUCTS_KEY)
  if (!saved) return []

  try {
    const products: unknown = JSON.parse(saved)
    if (!Array.isArray(products)) throw new Error('Saved compatibility products are not a list.')
    return products
      .filter((product): product is ProductSummary =>
        product !== null &&
        typeof product === 'object' &&
        typeof product.id === 'number' &&
        typeof product.name === 'string'
      )
      .slice(0, 4)
  } catch (error) {
    console.warn('Could not restore saved compatibility products.', error)
    localStorage.removeItem(COMPATIBILITY_PRODUCTS_KEY)
    return []
  }
}

export function CompatibilityPage() {
  const [searchParams] = useSearchParams()
  const preselectedId = Number(searchParams.get('productId'))
  const check = useCompatibility()
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search.trim())
  const { data: preselectedProduct } = useProduct(preselectedId)
  const {
    data: catalog,
    isFetching: catalogFetching,
    isPlaceholderData: catalogPlaceholder,
  } = useProducts(
    { q: deferredSearch || undefined, page: 0, size: 20 },
    Boolean(deferredSearch)
  )

  const [selected, setSelected] = useState<ProductSummary[]>(getSavedProducts)
  const [result, setResult] = useState<CompatibilityResult | null>(null)
  const [swaps, setSwaps] = useState<SaferSwapResult | null>(null)
  const [checkError, setCheckError] = useState<string | null>(null)
  const preselectionHandled = useRef(false)

  const searchResults = catalogPlaceholder ? [] : catalog?.content ?? []
  const compatibilityScore = result ? getCompatibilityScore(result) : 0

  useEffect(() => {
    localStorage.setItem(COMPATIBILITY_PRODUCTS_KEY, JSON.stringify(selected))
  }, [selected])

  useEffect(() => {
    if (!preselectedId || !preselectedProduct || preselectionHandled.current) return
    preselectionHandled.current = true
    setSelected((prev) => prev.some((item) => item.id === preselectedId) || prev.length >= 4 ? prev : [...prev, preselectedProduct])
  }, [preselectedId, preselectedProduct])

  const toggle = (product: ProductSummary) => {
    setSelected((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : prev.length < 4 ? [...prev, product] : prev
    )
    setResult(null)
    setSwaps(null)
    setCheckError(null)
  }

  const handleCheck = async () => {
    setCheckError(null)
    try {
      const res = await check.mutateAsync(selected.map((product) => product.id))
      setResult(res)
      trackTelemetry('compatibility_check', {
        productCount: selected.length,
        conflictCount: res.conflicts.length,
        safe: res.safe,
      })
      if (!res.safe && res.ingredientsAvailable !== false) {
        const swapRes = await compatibilityApi.swaps(selected.map((product) => product.id))
        setSwaps(swapRes.data.data)
      } else {
        setSwaps(null)
      }
    } catch (error) {
      setCheckError(error instanceof Error ? error.message : 'Compatibility check failed. Please try again.')
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <GitCompare className="w-6 h-6 text-primary-500" /> Compatibility checker
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Search for products to add 2–4 items and check for known ingredient conflicts.
        </p>
      </div>

      {/* Product selector */}
      <Card>
        <h2 className="font-semibold text-gray-800 mb-3">Find products</h2>
        <label className="relative mb-4 block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search any product by name or brand"
            aria-label="Search product catalog"
            className="input pl-9"
          />
        </label>

        {selected.length > 0 && (
          <div className="mb-4 grid grid-cols-1 gap-2 border-b border-gray-100 pb-4 sm:grid-cols-2" aria-label="Selected products">
            {selected.map((product) => (
              <div key={product.id} className="flex min-w-0 items-center gap-3 rounded-lg bg-primary-50 p-2">
                <ProductPhoto product={product} className="h-14 w-14 shrink-0 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">{product.name}</p>
                  {product.brand && <p className="truncate text-xs text-gray-500">{product.brand}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => toggle(product)}
                  aria-label={`Remove ${product.name}`}
                  className="rounded-full p-1 text-gray-500 hover:bg-white hover:text-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {catalogFetching && !catalog ? (
          <div className="flex justify-center py-6"><Spinner className="w-5 h-5" /></div>
        ) : deferredSearch && !searchResults.length && !catalogFetching ? (
          <Empty message="No matching products found." />
        ) : deferredSearch ? (
          <div className="flex flex-col gap-2">
            {searchResults.map((p) => {
              const isSelected = selected.some((item) => item.id === p.id)
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => toggle(p)}
                  disabled={!isSelected && selected.length >= 4}
                  className={clsx(
                    'flex items-center gap-3 p-3 rounded-lg border-2 text-left transition-all disabled:cursor-not-allowed disabled:opacity-50',
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-100 hover:border-gray-200 bg-white'
                  )}
                >
                  <ProductPhoto product={p} className="h-12 w-12 shrink-0 rounded-md object-cover" />
                  <div className={clsx(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors',
                    isSelected ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                  )}>{isSelected && <div className="w-2 h-2 rounded-full bg-white" />}</div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                    {p.brand && <p className="text-xs text-gray-400">{p.brand}</p>}
                  </div>
                </button>
              )
            })}
            {catalogFetching && <div className="flex justify-center py-3"><Spinner className="h-5 w-5" /></div>}
          </div>
        ) : null}

        {selected.length >= 2 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Button
              type="button"
              onClick={handleCheck}
              loading={check.isPending}
              className="gap-2"
            >
              <GitCompare className="w-4 h-4" />
              Check {selected.length} products
            </Button>
            {checkError && <p role="alert" className="mt-2 text-sm text-red-700">{checkError}</p>}
          </div>
        )}
      </Card>

      {/* Result */}
      {result && (
        <Card>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row items-center gap-6 p-5 bg-gray-50 rounded-xl">
              <ScoreCircle
                score={compatibilityScore}
                label={compatibilityScore >= 80 ? 'EXCELLENT' : compatibilityScore >= 60 ? 'GOOD' : compatibilityScore >= 40 ? 'CAUTION' : 'POOR'}
              />
              <div className="flex-1 min-w-0 w-full">
                <p className={clsx('font-semibold', result.safe ? 'text-green-700' : 'text-red-700')}>
                  {result.ingredientsAvailable === false
                    ? 'Ingredients not available yet'
                    : result.safe
                      ? 'No known conflicts found'
                      : `${result.conflicts.length} known interaction${result.conflicts.length === 1 ? '' : 's'} found`}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Compatibility rating: <span className="font-semibold text-gray-900">{compatibilityScore}/100</span>
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  {result.ingredientsAvailable === false
                    ? 'Ingredients are not available yet for at least one selected product. SkinSight does not show an unverified product combination as Safe.'
                    : result.safe
                    ? `No known conflicts were found for ${result.productNames.join(' + ')} in SkinSight’s ingredient interaction data. This does not guarantee the products are safe for everyone.`
                    : `${result.productNames.join(' + ')} has a lower compatibility score because of the ingredient interactions below.`}
                </p>
              </div>
            </div>

            {result.conflicts.length > 0 && (
              <div className="flex flex-col gap-3">
                {result.conflicts.map((c, i) => (
                  <div
                    key={i}
                    className={clsx('border-l-4 rounded-r-lg p-4', SEVERITY_COLOR[c.severity])}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm text-gray-900">
                        {c.ingredientA} + {c.ingredientB}
                      </span>
                      <span className={clsx('badge text-[10px]', SEVERITY_BADGE[c.severity])}>
                        {c.severity}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{c.description}</p>
                  </div>
                ))}
              </div>
            )}

            {!result.safe && (
              <div className="flex flex-col gap-3 rounded-xl border border-primary-100 bg-primary-50/40 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-semibold text-gray-900">Safer Swap</h2>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-primary-700">
                    Science-Matched (Unsponsored)
                  </span>
                </div>
                {swaps?.alternatives.length ? (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {swaps.alternatives.map((alternative) => (
                      <a
                        key={alternative.productId}
                        href={`/products/${alternative.productId}`}
                        onClick={() => trackTelemetry('safer_swap_click', {
                          originalProductId: swaps.originalProductId,
                          alternativeProductId: alternative.productId,
                          matchScore: alternative.matchScore,
                        })}
                        className="flex items-center gap-3 rounded-lg border border-primary-100 bg-white p-3 hover:border-primary-300"
                      >
                        {alternative.imageUrl ? (
                          <img
                            src={alternative.imageUrl}
                            alt={alternative.name}
                            className="h-16 w-16 rounded-md object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-100 text-xs text-gray-400">Photo</div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-900">{alternative.name}</p>
                          {alternative.brand && <p className="truncate text-xs text-gray-500">{alternative.brand}</p>}
                          <p className="mt-1 text-xs font-semibold text-emerald-700">{alternative.matchScore}% match</p>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">
                    No verified alternative is available from the complete INCI catalog yet. No alternative should be treated as safe.
                  </p>
                )}
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
