import { useEffect, useState } from 'react'
import { Package } from 'lucide-react'
import type { ProductSummary } from '@/types'

interface BeautyFactsProduct {
  product_name?: string
  brands?: string
  image_front_url?: string
  code?: string
}

interface BeautyFactsSearchResponse {
  products?: BeautyFactsProduct[]
}

interface ProductPhotoMatch {
  imageUrl: string
  sourceUrl: string
}

type PhotoState = 'loading' | 'ready' | 'missing' | 'error'

const photoLookups = new Map<string, Promise<ProductPhotoMatch | null>>()
const confirmedPhotoKey = (productId: number) => `skinsight:confirmed-product-photo:${productId}`

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

async function findProductPhoto(product: ProductSummary): Promise<ProductPhotoMatch | null> {
  const cacheKey = `${normalize(product.name)}|${normalize(product.brand ?? '')}`
  const cached = photoLookups.get(cacheKey)
  if (cached) return cached

  const lookup = (async () => {
    const searchTerms = [product.brand, product.name].filter(Boolean).join(' ')
    const params = new URLSearchParams({
      search_terms: searchTerms,
      search_simple: '1',
      action: 'process',
      json: '1',
      page_size: '20',
      fields: 'product_name,brands,image_front_url,code',
    })
    const response = await fetch(`https://world.openbeautyfacts.org/cgi/search.pl?${params}`)
    if (!response.ok) throw new Error(`Product photo search failed (${response.status})`)

    const data = (await response.json()) as BeautyFactsSearchResponse
    if (!Array.isArray(data.products)) throw new Error('Product photo search returned an invalid response')

    const brandTokens = normalize(product.brand ?? '').split(' ').filter(Boolean)
    const nameTokens = normalize(product.name)
      .split(' ')
      .filter((token) => token.length > 1 && !brandTokens.includes(token))
    if (!nameTokens.length) return null

    const matches = data.products
      .filter((candidate) => {
        const candidateBrands = (candidate.brands ?? '').split(',').map(normalize)
        if (brandTokens.length && !brandTokens.every((token) => candidateBrands.some((brand) => brand.split(' ').includes(token)))) {
          return false
        }

        const candidateTokens = new Set(normalize(candidate.product_name ?? '').split(' '))
        const matchedTokens = nameTokens.filter((token) => candidateTokens.has(token)).length
        return matchedTokens >= Math.min(2, nameTokens.length) && matchedTokens / nameTokens.length >= 0.8
      })
      .filter((candidate): candidate is BeautyFactsProduct & { image_front_url: string; code: string } => {
        if (!candidate.image_front_url || !candidate.code) return false
        try {
          return new URL(candidate.image_front_url).hostname === 'images.openbeautyfacts.org'
        } catch {
          return false
        }
      })
      .map((candidate) => ({
        imageUrl: candidate.image_front_url,
        sourceUrl: `https://world.openbeautyfacts.org/product/${encodeURIComponent(candidate.code)}`,
      }))

    return matches[0] ?? null
  })()

  photoLookups.set(cacheKey, lookup)
  try {
    return await lookup
  } catch (error) {
    photoLookups.delete(cacheKey)
    throw error
  }
}

export function ProductPhoto({
  product,
  className = '',
  allowVerification = false,
}: {
  product: ProductSummary
  className?: string
  allowVerification?: boolean
}) {
  const storedPhoto = product.imageUrl && !product.imageUrl.startsWith('https://images.unsplash.com/')
    ? product.imageUrl
    : null
  const [photoUrl, setPhotoUrl] = useState<string | null>(storedPhoto)
  const [photoSource, setPhotoSource] = useState<string | null>(null)
  const [state, setState] = useState<PhotoState>(storedPhoto ? 'ready' : 'loading')
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [confirmationError, setConfirmationError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    if (storedPhoto) {
      setPhotoUrl(storedPhoto)
      setPhotoSource(null)
      setState('ready')
      return () => {
        active = false
      }
    }

    setPhotoUrl(null)
    setState('loading')
    findProductPhoto(product)
      .then((url) => {
        if (!active) return
        setPhotoUrl(url?.imageUrl ?? null)
        setPhotoSource(url?.sourceUrl ?? null)
        setState(url ? 'ready' : 'missing')
      })
      .catch(() => {
        if (active) setState('error')
      })

    return () => {
      active = false
    }
  }, [product, storedPhoto])

  useEffect(() => {
    setIsConfirmed(false)
    setConfirmationError(null)
    if (!allowVerification || !photoUrl || !photoSource) return

    try {
      const saved = localStorage.getItem(confirmedPhotoKey(product.id))
      if (!saved) return
      const confirmation = JSON.parse(saved) as { imageUrl?: string; sourceUrl?: string }
      setIsConfirmed(confirmation.imageUrl === photoUrl && confirmation.sourceUrl === photoSource)
    } catch {
      setConfirmationError('Could not read the saved photo confirmation.')
    }
  }, [allowVerification, photoSource, photoUrl, product.id])

  const confirmPhoto = () => {
    if (!photoUrl || !photoSource) return
    try {
      localStorage.setItem(confirmedPhotoKey(product.id), JSON.stringify({
        imageUrl: photoUrl,
        sourceUrl: photoSource,
        confirmedAt: new Date().toISOString(),
      }))
      setIsConfirmed(true)
      setConfirmationError(null)
    } catch {
      setConfirmationError('Could not save the photo confirmation on this device.')
    }
  }

  if (photoUrl) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={photoUrl}
          alt={`${product.brand ? `${product.brand} ` : ''}${product.name}`}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => {
            setPhotoUrl(null)
            setPhotoSource(null)
            setState('missing')
          }}
        />
        {photoSource && (
          <a
            href={photoSource}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-1 right-1 rounded bg-white/90 px-1.5 py-0.5 text-[9px] text-gray-600 hover:text-primary-700"
          >
            Photo: Open Beauty Facts
          </a>
        )}
        {allowVerification && photoSource && (
          <>
            <button
              type="button"
              onClick={confirmPhoto}
              disabled={isConfirmed}
              className="absolute bottom-1 left-1 rounded bg-white/90 px-1.5 py-0.5 text-[9px] text-gray-600 hover:text-primary-700 disabled:text-emerald-700"
            >
              {isConfirmed ? 'Confirmed on this device' : 'Confirm photo match'}
            </button>
            {confirmationError && (
              <span role="alert" className="absolute left-1 top-1 rounded bg-white/95 px-1.5 py-0.5 text-[9px] text-red-700">
                {confirmationError}
              </span>
            )}
          </>
        )}
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`${product.name}: ${state === 'loading' ? 'searching for product photo' : 'product photo unavailable'}`}
      className={`${className} flex flex-col items-center justify-center gap-2 bg-gray-50 px-3 text-center text-xs text-gray-500`}
    >
      <Package className="h-6 w-6 text-gray-300" />
      {state === 'loading' ? 'Finding product photo…' : state === 'error' ? 'Product photo search unavailable' : 'No matching product photo found'}
    </div>
  )
}
