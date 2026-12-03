import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import { Button, Empty, Spinner } from '@/components/ui'
import { ProductPhoto } from '@/components/products/ProductPhoto'
import type { ProductSummary } from '@/types'
import { trackTelemetry } from '@/lib/telemetry'

const CATEGORIES = [
  { label: 'All products', value: '' },
  { label: 'Cleansers', value: 'CLEANSER' },
  { label: 'Toners', value: 'TONER' },
  { label: 'Serums', value: 'SERUM' },
  { label: 'Moisturizers', value: 'MOISTURIZER' },
]

function getRoutineStep(category: string | null) {
  switch (category?.toUpperCase()) {
    case 'CLEANSER': return 'Cleanse'
    case 'TONER': return 'Tone'
    case 'SERUM': return 'Treat'
    case 'EXFOLIANT': return 'Exfoliate'
    case 'MOISTURIZER': return 'Moisturize'
    case 'SUNSCREEN': return 'Protect'
    default: return null
  }
}

function ProductCard({ product }: { product: ProductSummary }) {
  const { search } = useLocation()
  const step = getRoutineStep(product.category)

  return (
    <Link
      to={`/products/${product.id}`}
      state={{ catalogSearch: search }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lg"
    >
      <div className="relative grid place-items-center overflow-hidden border-b border-gray-100 bg-white py-3">
        <ProductPhoto product={product} className="product-photo-frame" />
        {product.verifiedInci && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-emerald-800 shadow-sm">
            <Check className="h-3 w-3" /> Official INCI
          </span>
        )}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-white text-gray-800 opacity-0 shadow-md transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-1 min-h-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-500">
          {product.brand || 'Skincare'}
        </p>
        <h2 className="mb-4 text-lg font-semibold leading-snug sm:text-xl text-gray-900 transition-colors group-hover:text-primary-700">
          {product.name}
        </h2>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs text-gray-500">
          <span>{product.ingredientCount ? `${product.ingredientCount} ingredients` : 'View ingredients'}</span>
          {step && <span className="rounded-full bg-primary-50 px-2.5 py-1 font-medium text-gray-600">{step}</span>}
        </div>
      </div>
    </Link>
  )
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || ''
  const page = Math.max(0, parseInt(searchParams.get('page') || '0', 10) || 0)
  const search = searchParams.get('q') || ''
  const [localQ, setLocalQ] = useState(search)

  useEffect(() => setLocalQ(search), [search])

  const { data, isLoading } = useProducts({ q: search || undefined, category: category || undefined, page })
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
    window.setTimeout(() => trackTelemetry('search_completed', {
      queryLength: nextQuery.length,
      durationMs: Math.round(performance.now() - startedAt),
    }), 50)
  }

  const handleCategoryClick = (value: string) => {
    setSearchParams((prev) => {
      if (value) prev.set('category', value)
      else prev.delete('category')
      prev.set('page', '0')
      return prev
    })
  }

  const handlePageChange = (nextPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', String(nextPage))
      return prev
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto flex w-full flex-col gap-8 pb-8">
      <section className="rounded-2xl border border-primary-100 bg-gradient-to-br from-white to-primary-50 px-5 py-8 sm:px-9 sm:py-10 lg:px-12">
        <div className="max-w-3xl text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">SkinSight product guide</p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">Find skincare that fits your routine</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Explore cleansers, serums, moisturizers and more. Open a product to review its ingredients and check it against your skin profile.
          </p>
          <form onSubmit={handleSearch} className="mt-6 flex max-w-2xl gap-2 rounded-2xl border border-primary-200 bg-white p-1.5 shadow-sm focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={localQ}
                onChange={(e) => setLocalQ(e.target.value)}
                placeholder="Search by product or brand"
                aria-label="Search products by name or brand"
                className="h-11 w-full border-0 bg-transparent pl-10 pr-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0"
              />
            </div>
            <Button type="submit" variant="primary" className="shrink-0 px-5">Search</Button>
          </form>
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Filter products by category">
          <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-gray-400" />
          {CATEGORIES.map((item) => (
            <button
              key={item.value || 'all'}
              type="button"
              onClick={() => handleCategoryClick(item.value)}
              aria-pressed={category === item.value}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${category === item.value
                ? 'bg-primary-800 text-white'
                : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-900'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4 border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{search ? `Results for “${search}”` : (CATEGORIES.find((item) => item.value === category)?.label ?? 'All products')}</h2>
            <p className="mt-1 text-sm text-gray-500">
              {data ? `${data.totalElements.toLocaleString()} products in SkinSight` : 'Browse products and their ingredient lists'}
            </p>
          </div>
          {data && data.totalPages > 1 && <span className="hidden text-sm text-gray-500 sm:inline">Page {page + 1} of {data.totalPages}</span>}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div>
        ) : !products.length ? (
          <Empty message="No products found. Try a different search." />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>

            {data && data.totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-2">
                <Button variant="outline" disabled={page === 0} onClick={() => handlePageChange(page - 1)}>
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
                <span className="min-w-24 text-center text-sm text-gray-500">{page + 1} / {data.totalPages}</span>
                <Button variant="outline" disabled={page >= data.totalPages - 1} onClick={() => handlePageChange(page + 1)}>
                  Next <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
