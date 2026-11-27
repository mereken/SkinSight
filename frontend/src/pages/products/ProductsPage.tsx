import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Package } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import { Button, Empty, Spinner } from '@/components/ui'
import { ProductPhoto } from '@/components/products/ProductPhoto'
import type { ProductSummary } from '@/types'
import { trackTelemetry } from '@/lib/telemetry'

const CATEGORIES = ['All', 'MOISTURIZER', 'SERUM', 'CLEANSER', 'EXFOLIANT', 'SUNSCREEN', 'TONER']

function getRiskLabel(product: ProductSummary) {
  const name = `${product.name} ${product.brand ?? ''}`.toLowerCase()
  if (name.includes('retinol') || name.includes('salicylic') || name.includes('glycolic') || name.includes('lactic') || name.includes('vitamin c') || name.includes('niacinamide')) {
    return { label: 'High interaction risk', tone: 'bg-red-100 text-red-700' }
  }
  if (name.includes('cleanser') || name.includes('moisturizer') || name.includes('toner')) {
    return { label: 'Routine friendly', tone: 'bg-emerald-100 text-emerald-700' }
  }
  return { label: 'Check ingredients', tone: 'bg-amber-100 text-amber-700' }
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

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const page = parseInt(searchParams.get('page') || '0', 10)
  const search = searchParams.get('q') || ''
  const [localQ, setLocalQ] = useState(search)

  useEffect(() => {
    setLocalQ(search)
  }, [search])

  const { data, isLoading } = useProducts({
    q: search || undefined,
    category: category || undefined,
    page,
  })

  const products = useMemo(() => data?.content ?? [], [data])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const nextQuery = localQ.trim()
    const startedAt = performance.now()
    setSearchParams((prev) => {
      if (nextQuery) prev.set('q', nextQuery)
      else prev.delete('q')
      prev.set('page', '0')
      return prev
    })
    window.setTimeout(() => {
      trackTelemetry('search_completed', {
        queryLength: nextQuery.length,
        durationMs: Math.round(performance.now() - startedAt),
      })
    }, 50)
  }

  const handleCategoryClick = (val: string) => {
    setSearchParams((prev) => {
      if (val) prev.set('category', val)
      else prev.delete('category')
      prev.set('page', '0')
      return prev
    })
  }

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', String(newPage))
      return prev
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>

        <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={localQ}
              onChange={(e) => setLocalQ(e.target.value)}
              placeholder="Search products..."
              className="input pl-9"
            />
          </div>
          <Button type="submit" variant="primary">Search</Button>
        </form>
      </div>

      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => {
          const val = cat === 'All' ? '' : cat
          return (
            <button
              key={cat}
              onClick={() => handleCategoryClick(val)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                category === val
                  ? 'bg-primary-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-400'
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20"><Spinner className="w-8 h-8" /></div>
      ) : !products.length ? (
        <Empty message="No products found. Try a different search." />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => {
              const risk = getRiskLabel(product)
              return (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="card overflow-hidden hover:shadow-md hover:border-primary-100 transition-all group"
                >
                  <div className="h-32 bg-gradient-to-br from-primary-50 to-emerald-50">
                    <ProductPhoto product={product} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 truncate transition-colors">
                          {product.name}
                        </h3>
                        {product.brand && <p className="text-sm text-gray-500">{product.brand}</p>}
                      </div>
                      {product.category && (
                        <span className="self-start text-[10px] bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-medium">
                          {product.category}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-semibold rounded-full px-2 py-1 ${risk.tone}`}>
                        {risk.label}
                      </span>
                      <span className="text-[10px] text-gray-400">Routine check</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-primary-100 bg-primary-50 px-2 py-1 text-[10px] font-semibold text-primary-700">
                        {getRoutineStep(product.category)}
                      </span>
                      {product.verifiedInci && (
                        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                          Verified INCI
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {data && data.totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-2">
              <Button variant="outline" disabled={page === 0} onClick={() => handlePageChange(page - 1)}>
                Previous
              </Button>
              <span className="text-sm text-gray-500">
                Page {page + 1} of {data.totalPages}
              </span>
              <Button variant="outline" disabled={page >= data.totalPages - 1} onClick={() => handlePageChange(page + 1)}>
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
