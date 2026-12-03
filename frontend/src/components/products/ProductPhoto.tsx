import { useEffect, useState } from 'react'
import { Package } from 'lucide-react'
import type { ProductSummary } from '@/types'

interface ProductPhotoMatch {
  imageUrl: string
  sourceUrl: string
}

interface BeautyFactsProduct {
  product_name?: string
  brands?: string
  image_front_url?: string
  code?: string
}

interface BeautyFactsSearchResponse {
  products?: BeautyFactsProduct[]
}

type PhotoState = 'loading' | 'ready' | 'missing' | 'error'

const photoLookups = new Map<string, Promise<ProductPhotoMatch | null>>()
const confirmedPhotoKey = (productId: number) => `skinsight:confirmed-product-photo:${productId}`

const catalogPhotos: Array<{ names: string[]; brands: string[]; imageUrl: string; sourceUrl: string }> = [
  {
    names: ['1025 Dokdo Cleanser'],
    brands: ['Round Lab'],
    imageUrl: 'https://roundlab.com/cdn/shop/files/Dokdo_cleanser_renewed.webp?v=1772852868&width=1946',
    sourceUrl: 'https://roundlab.com/products/1025-dokdo-cleanser',
  },
  {
    names: ['Madagascar Centella Ampoule'],
    brands: ['SKIN1004'],
    imageUrl: 'https://www.skin1004.com/cdn/shop/files/skin1004-ampoule-serum-centella-ampoule-1246455500_1440x.png?v=1782787571',
    sourceUrl: 'https://www.skin1004.com/products/skin1004-madagascar-centella-ampoule',
  },
  {
    names: ['345 Relief Cream'],
    brands: ['Dr.Althea', 'Dr. Althea'],
    imageUrl: 'https://doctoraltheaglobal.com/cdn/shop/files/345_1743b751-f56b-4476-a457-a10f33f0090b.jpg?v=1788504508&width=1200',
    sourceUrl: 'https://doctoraltheaglobal.com/products/345-relief-cream',
  },
  {
    names: ['Heartleaf 77 Soothing Toner'],
    brands: ['Anua'],
    imageUrl: 'https://anua.com/cdn/shop/files/anua-us-toner-heartleaf-77-soothing-toner-1239193744.jpg?v=1779181932&width=2000',
    sourceUrl: 'https://anua.com/products/heartleaf-77-soothing-toner',
  },
  {
    names: ['Low pH Good Morning Gel Cleanser'],
    brands: ['COSRX'],
    imageUrl: 'https://www.cosrx.co.kr/shopimages/cosrx/019000000591.jpg?1714461419',
    sourceUrl: 'https://www.cosrx.com/products/low-ph-good-morning-gel-cleanser',
  },
  {
    names: ['Paula BHA Exfoliant 2%', 'Skin Perfecting 2% BHA Liquid Exfoliant'],
    brands: ["Paula's Choice", 'Paula Choice'],
    imageUrl: 'https://www.paulaschoice.com/dw/image/v2/BBNX_PRD/on/demandware.static/-/Sites-pc-catalog/default/dw006e394e/images/products/2-percent-bha-liquid-exfoliant-2010-portrait.png',
    sourceUrl: 'https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201-2010.html',
  },
  {
    names: ['Cicaplast Baume B5', 'Cicaplast Baume B5+'],
    brands: ['La Roche-Posay'],
    imageUrl: 'https://www.laroche-posay-me.com/-/media/project/loreal/brand-sites/lrp/apac/mena/products/cicaplast/cicaplast-baume-b5-plus/larocheposayproductcicaplastbaumeb5100ml3337875816847.png',
    sourceUrl: 'https://www.laroche-posay-me.com/en/cicaplast/cicaplast-baume-b5-plus',
  },
  {
    names: ['Ordinary Niacinamide 10%', 'Niacinamide 10% + Zinc 1%'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dwce8a7cdf/Images/products/The%20Ordinary/rdn-niacinamide-10pct-zinc-1pct-30ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html',
  },
  {
    names: ['Hyaluronic Acid 2% + B5 (Original Formulation)'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw56cd0f2e/Images/products/The%20Ordinary/rdn-hyaluronic-acid-2pct-b5-30ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-original-formulation-100425.html',
  },
  {
    names: ['Squalane Cleanser'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw46744af7/Images/products/The%20Ordinary/rdn-squalane-cleanser-150ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-us/squalane-face-cleanser-100722.html',
  },
  {
    names: ['Retinol 0.5% Serum', 'Retinol 0.5% in Squalane'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dwf2a8fcd2/Images/products/The%20Ordinary/rdn-retinol-0-5pct-in-squalane-30ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-sg/retinol-05-in-squalane-serum-100440.html',
  },
  {
    names: ['Multi-Peptide + HA Serum'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw68423659/Images/products/The%20Ordinary/rdn-multi-peptide-ha-serum-30ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-us/multi-peptide-ha-serum-100613.html',
  },
  {
    names: ['Natural Moisturizing Factors + HA'],
    brands: ['The Ordinary'],
    imageUrl: 'https://theordinary.com/dw/image/v2/BFKJ_PRD/on/demandware.static/-/Sites-deciem-master/default/dw51f90af8/Images/products/The%20Ordinary/rdn-natural-moisturizing-factors-ha-30ml.png?sh=800&sm=fit&sw=800',
    sourceUrl: 'https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html',
  },
  {
    names: ['C-Firma Fresh Day Serum', 'C-Firma Fresh Vitamin-C Day Serum'],
    brands: ['Drunk Elephant'],
    imageUrl: 'https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-itemmaster_drunkelephant/default/dwf4173c32/products/images/2026/February/C-Firma_new_images/C-Firma_new_PDP_1.jpg?sh=1408&sm=fit&sw=1408',
    sourceUrl: 'https://www.drunkelephant.com/collections/serums/c-firma-fresh-vitamin-c-day-serum-812343034358.html',
  },
  {
    names: ['Protini Polypeptide Cream'],
    brands: ['Drunk Elephant'],
    imageUrl: 'https://www.drunkelephant.com/dw/image/v2/BBSK_PRD/on/demandware.static/-/Sites-itemmaster_drunkelephant/default/dw8edb26bf/products/images/2026/August/Protini/Protini-PDP-01_Hero.jpg?sh=1408&sm=fit&sw=1408',
    sourceUrl: 'https://www.drunkelephant.com/collections/moisturizers/protini-polypeptide-firming-refillable-moisturizer-999DE00000103.html',
  },
  {
    names: ['CeraVe Moisturizing Cream'],
    brands: ['CeraVe'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/89810100003/web/696d674d61696e5064705f65666636323263633265316134643938396533393233386530306264643963358de7457a7af549e.jpg',
    sourceUrl: 'https://goldapple.kz/89810100003-moisturising',
  },
  {
    names: ['Moisturizing Lotion'],
    brands: ['CeraVe'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/89810100002/web/696d674d61696e566572746963616c5f32633533656662643034396234623661613131343266333134656634336262358df0f0b5fef5234.jpg',
    sourceUrl: 'https://goldapple.kz/89810100002-moisturising',
  },
  {
    names: ['Hydrating Cream-to-Foam Cleanser'],
    brands: ['CeraVe'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/19760325596/web/696d674d61696e566572746963616c5f33666335396232353064303434666262396163396531313063383932623534628df0f46ae795e7c.jpg',
    sourceUrl: 'https://goldapple.kz/19760325596-creamy-cleanser',
  },
  {
    names: ['Low pH Good Morning Gel Cleanser'],
    brands: ['COSRX'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/19000048745/web/696d674d61696e5064705f65666636323263633265316134643938396533393233386530306264643963358de7457a7af549e.jpg',
    sourceUrl: 'https://goldapple.kz/19000048745-low-ph-good-morning-cleanser-mini',
  },
  {
    names: ['Relief Sun: Rice + Probiotics'],
    brands: ['Beauty of Joseon'],
    imageUrl: 'https://ccdn.goldapple.ru/p/p/19000391539/web/696d674d61696e566572746963616c5f61333263353239643030306534663938383335393761353532333961666231398df10c21df9e60c.jpg',
    sourceUrl: 'https://goldapple.kz/19000391539-rice-and-probiotics',
  },
  {
    names: ['Advanced Night Repair'],
    brands: ['Estee Lauder', 'Estée Lauder'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/19760313175/web/696d674d61696e566572746963616c5f35323661376631326135303234613263393463386366373232393563653664648df20967925304f.jpg',
    sourceUrl: 'https://goldapple.kz/19760313175-advanced-night-repair-synchronized-multi-recovery-complex',
  },
  {
    names: ['BHA Blackhead Power Liquid'],
    brands: ['COSRX'],
    imageUrl: 'https://cdn-01.goldapple.ru/p/p/97560200010/web/696d674d61696e566572746963616c5f30333265663762383535303634396637393336633331336636333564656365308df100335f446a7.jpg',
    sourceUrl: 'https://goldapple.kz/97560200010-bha-blackhead-power-liquid',
  },
]

function getCatalogPhoto(product: ProductSummary): ProductPhotoMatch | null {
  const name = normalize(product.name)
  const brand = normalize(product.brand ?? '')
  const match = catalogPhotos.find((photo) =>
    photo.brands.some((knownBrand) => normalize(knownBrand) === brand) &&
    photo.names.some((knownName) => {
      const normalizedKnownName = normalize(knownName)
      return name === normalizedKnownName || name.includes(normalizedKnownName) || normalizedKnownName.includes(name)
    })
  )
  return match ? { imageUrl: match.imageUrl, sourceUrl: match.sourceUrl } : null
}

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
  const catalogPhoto = product.imageUrl?.startsWith('https://storage.skinsort.com/')
    ? null
    : getCatalogPhoto(product)
  const storedPhoto = catalogPhoto?.imageUrl ?? (product.imageUrl && !product.imageUrl.startsWith('https://images.unsplash.com/')
    ? product.imageUrl
    : null)
  const [photoUrl, setPhotoUrl] = useState<string | null>(storedPhoto)
  const [photoSource, setPhotoSource] = useState<string | null>(catalogPhoto?.sourceUrl ?? null)
  const [state, setState] = useState<PhotoState>(storedPhoto ? 'ready' : 'loading')
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [confirmationError, setConfirmationError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    if (storedPhoto) {
      setPhotoUrl(storedPhoto)
      setPhotoSource(catalogPhoto?.sourceUrl ?? null)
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
  }, [product.id, product.name, product.brand, catalogPhoto?.imageUrl, catalogPhoto?.sourceUrl, storedPhoto])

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
          className="h-full w-full object-contain"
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
            Photo: {photoSource.includes('goldapple.kz') ? 'Gold Apple' : photoSource.includes('openbeautyfacts.org') ? 'Open Beauty Facts' : 'Official brand'}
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
