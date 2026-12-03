import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronDown, GitCompare, Heart, Sparkles, FlaskConical } from 'lucide-react'
import { useProduct, useAnalysis, useProducts } from '@/hooks/useProducts'
import { useFavorites } from '@/hooks/useAuth'
import { userApi } from '@/api'
import { useAuthStore } from '@/store/authStore'
import { Button, Spinner } from '@/components/ui'
import { AnalysisPanel } from '@/components/AnalysisPanel'
import { ProductPhoto } from '@/components/products/ProductPhoto'
import { getCompatibilityScore } from '@/lib/compatibilityScore'
import { useQueryClient } from '@tanstack/react-query'
import { useCompatibility } from '@/hooks/useProducts'
import axios from 'axios'
import type { AnalysisResult, CompatibilityResult, ProductSummary } from '@/types'

function getRoutineStep(category?: string | null) {
  switch (category) {
    case 'CLEANSER':
      return '1. Cleanse'
    case 'SERUM':
      return '2. Treat'
    case 'MOISTURIZER':
      return '4. Moisturize'
    case 'SUNSCREEN':
      return '4. Protect'
    case 'EXFOLIANT':
      return '2. Exfoliate'
    case 'TONER':
      return '3. Balance'
    default:
      return 'Routine step'
  }
}

function buildAlternatives(product: ProductSummary | undefined, products: ProductSummary[] | undefined, favorites: ProductSummary[] = []) {
  if (!product || !products) return []

  const routineIds = new Set(favorites.map((item) => item.id))

  return products
    .filter((candidate) =>
      candidate.id !== product.id &&
      !routineIds.has(candidate.id) &&
      !!product.category &&
      candidate.category === product.category
    )
    .slice(0, 3)
}

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  return <ProductDetail key={id} productId={Number(id)} />
}

const PREVIEW_COUNT = 5

function ProductDetail({ productId }: { productId: number }) {
  useEffect(() => { window.scrollTo(0, 0) }, [productId])
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()
  const { state } = useLocation()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())
  const qc = useQueryClient()

  const { data: product, isLoading } = useProduct(productId)
  const { data: favorites = [] } = useFavorites(isAuthenticated)
  const { data: productCatalog = { content: [] } } = useProducts({
    category: product?.category ?? undefined,
    page: 0,
    size: 100,
  })
  const analyze = useAnalysis(productId)
  const compatibilityCheck = useCompatibility()
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [analysisError, setAnalysisError] = useState<string | null>(null)
  const [checkedAlternativeId, setCheckedAlternativeId] = useState<number | null>(null)
  const [alternativeResult, setAlternativeResult] = useState<CompatibilityResult | null>(null)
  const [alternativeError, setAlternativeError] = useState<string | null>(null)
  const [compatibilityError, setCompatibilityError] = useState<string | null>(null)
  const [isAddingToCompatibility, setIsAddingToCompatibility] = useState(false)

  const isFav = favorites.some((f) => f.id === productId)
  const alternatives = useMemo(
    () => buildAlternatives(product, productCatalog.content, favorites),
    [favorites, product, productCatalog.content]
  )

  const toggleFavorite = async () => {
    if (isFav) await userApi.removeFavorite(productId)
    else await userApi.addFavorite(productId)
    qc.invalidateQueries({ queryKey: ['favorites'] })
  }

  const handleAnalyze = async () => {
    setAnalysisError(null)
    if (!product?.ingredients.length) {
      setAnalysisError('No ingredients are listed in SkinSight’s catalog for this product.')
      return
    }
    try {
      const result = await analyze.mutateAsync()
      setAnalysisResult(result)
    } catch (error) {
      const responseMessage = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : null
      setAnalysisError(responseMessage ?? (error instanceof Error ? error.message : 'Analysis failed. Please try again.'))
    }
  }

  const handleCheckAlternative = async (alternative: ProductSummary) => {
    setCheckedAlternativeId(alternative.id)
    setAlternativeResult(null)
    setAlternativeError(null)
    try {
      const result = await compatibilityCheck.mutateAsync([productId, alternative.id])
      setAlternativeResult(result)
    } catch (error) {
      setAlternativeError(error instanceof Error ? error.message : 'Could not check ingredient compatibility.')
    }
  }

  const handleAddToCompatibility = async () => {
    setCompatibilityError(null)
    setIsAddingToCompatibility(true)
    try {
      if (!isFav) await userApi.addFavorite(productId)
      await qc.invalidateQueries({ queryKey: ['favorites'] })
      navigate(`/compatibility?productId=${productId}`)
    } catch (error) {
      const responseMessage = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : null
      setCompatibilityError(responseMessage ?? (error instanceof Error ? error.message : 'Could not add this product to compatibility.'))
    } finally {
      setIsAddingToCompatibility(false)
    }
  }

  if (isLoading) return <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>
  if (!product) return <p className="text-gray-500">Product not found.</p>

  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <Link
        to={{ pathname: '/products', search: state?.catalogSearch ?? '' }}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" /> Back to products
      </Link>

      <div className="card overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr]">
          <div className="grid content-center bg-gradient-to-br from-primary-50 to-canvas py-3">
            <ProductPhoto product={product} className="product-photo-frame" allowVerification />
          </div>

          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {product.category && (
                    <span className="text-[10px] bg-primary-50 text-primary-600 px-2.5 py-1 rounded-full font-medium">
                      {product.category}
                    </span>
                  )}
                  <span className="text-[10px] bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium">
                    {getRoutineStep(product.category)}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                {product.brand && <p className="text-sm text-gray-500">{product.brand}</p>}
              </div>
              {isAuthenticated && (
                <button onClick={toggleFavorite} className="shrink-0 mt-0.5">
                  <Heart className={`w-5 h-5 transition-colors ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-300 hover:text-red-400'}`} />
                </button>
              )}
            </div>

            {product.description && (
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            )}

            {isAuthenticated ? (
              <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
                <Button
                  type="button"
                  onClick={handleAnalyze}
                  loading={analyze.isPending}
                  disabled={!product.ingredients.length}
                  className="gap-2"
                >
                  <FlaskConical className="w-4 h-4" /> Analyze for my skin
                </Button>
                {!product.ingredients.length && (
                  <p className="mt-2 text-xs text-amber-700">Analysis is unavailable because this product has no catalog-listed ingredients.</p>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddToCompatibility}
                  loading={isAddingToCompatibility}
                  className="gap-2"
                >
                  <GitCompare className="w-4 h-4" /> Add to compatibility
                </Button>
                <p className="w-full text-xs text-gray-500">Based on your skin type and conditions from your profile.</p>
                {analysisError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    Could not analyze this product: {analysisError}
                  </p>
                )}
                {compatibilityError && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    Could not add this product to compatibility: {compatibilityError}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-3">
                <Link to="/login" className="text-primary-600 font-medium hover:underline">Sign in</Link> to analyze this product for your skin type.
              </p>
            )}
          </div>
        </div>
      </div>

      {analysisResult && (
        <div className="card p-6 flex flex-col gap-4">
          <h2 className="font-semibold text-gray-900">Analysis result</h2>
          <AnalysisPanel result={analysisResult} ingredientCount={product.ingredients.length} />
        </div>
      )}

      <div className="card p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-primary-500" />
          Ingredients ({product.ingredients.length})
        </h2>
        {product.verifiedInci && product.inciSourceUrl && (
          <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
            Full ingredient list published by the brand, in label order. Formulas can vary by market or change over time; compare with your package.
            {' '}<a href={product.inciSourceUrl} target="_blank" rel="noreferrer" className="font-semibold underline">Official product page</a>
          </div>
        )}
        <ol id="product-ingredients" className="flex flex-col divide-y divide-gray-100">
          {(expanded ? product.ingredients : product.ingredients.slice(0, PREVIEW_COUNT)).map((ing) => (
            <li key={ing.id} className="flex items-baseline gap-3 py-2 text-sm">
              <span className="w-7 shrink-0 text-right text-xs tabular-nums text-gray-400">{ing.position}</span>
              <span className="font-medium text-gray-800">{ing.inciName}</span>
              {ing.commonName && ing.commonName.toLowerCase() !== ing.inciName.toLowerCase() && (
                <span className="text-xs text-gray-500">{ing.commonName}</span>
              )}
            </li>
          ))}
        </ol>
        {product.ingredients.length > PREVIEW_COUNT && (
          <button type="button" aria-controls="product-ingredients" aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="btn-outline self-start">
            {expanded ? 'Show fewer ingredients' : `Show all ${product.ingredients.length} ingredients`}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}

      </div>

      {alternatives.length > 0 && (
        <div className="card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-500" /> Same-category alternatives
            </h2>
            <span className="text-xs text-primary-700 bg-primary-50 px-2 py-1 rounded-full">{product.category}</span>
          </div>
          <p className="text-xs leading-relaxed text-gray-500">
            These products share a category; that alone does not make them safer. Check each option for known ingredient interactions and review its full label.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {alternatives.map((item) => (
              <div key={item.id} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col gap-3">
                <div className="group relative flex flex-col gap-3">
                  <ProductPhoto product={item} className="h-28 w-full rounded-lg [&_a]:z-10" />
                  <div className="flex flex-col gap-1">
                    <Link to={`/products/${item.id}`} state={{ catalogSearch: state?.catalogSearch }}
                      className="text-sm font-semibold text-gray-900 after:absolute after:inset-0 after:rounded-lg group-hover:text-primary-700 focus-visible:after:ring-2 focus-visible:after:ring-primary-500">
                      {item.name}
                    </Link>
                    {item.brand && <p className="text-xs text-gray-500">{item.brand}</p>}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-gray-100 px-2 py-1 font-medium text-gray-700">Same category</span>
                    <span className="text-gray-400">{item.category}</span>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleCheckAlternative(item)}
                  loading={compatibilityCheck.isPending && checkedAlternativeId === item.id}
                  disabled={compatibilityCheck.isPending}
                  className="w-full justify-center text-xs py-2"
                >
                  <GitCompare className="w-3.5 h-3.5" />
                  Check known interactions
                </Button>
                {checkedAlternativeId === item.id && alternativeResult && (
                  <div className={`rounded-lg px-3 py-2 text-xs ${alternativeResult.safe ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'}`}>
                    <div className="font-semibold mb-1">{getCompatibilityScore(alternativeResult)}/100 compatibility rating</div>
                    {alternativeResult.safe
                      ? 'No known interaction found in SkinSight’s data. This does not guarantee safety.'
                      : `${alternativeResult.conflicts.length} known interaction${alternativeResult.conflicts.length === 1 ? '' : 's'} found: ${alternativeResult.conflicts.map((conflict) => `${conflict.ingredientA} + ${conflict.ingredientB}`).join('; ')}`}
                  </div>
                )}
                {checkedAlternativeId === item.id && alternativeError && (
                  <p role="alert" className="text-xs text-red-700">{alternativeError}</p>
                )}
                <button
                  type="button"
                  onClick={() => userApi.addFavorite(item.id).then(() => qc.invalidateQueries({ queryKey: ['favorites'] }))}
                  className="btn-outline w-full justify-center text-xs py-2"
                >
                  Swap into routine
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
