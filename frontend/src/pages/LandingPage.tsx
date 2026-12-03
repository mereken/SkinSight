import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, GitCompare, ShieldCheck } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

const shelf = [
  { step: 'Cleanse', brand: 'Round Lab', name: '1025 Dokdo Cleanser', image: 'l2aqt741j94cun6on37kxqmo3jgx', color: '#dbe4ff' },
  { step: 'Treat', brand: 'The Ordinary', name: 'Niacinamide 10% + Zinc 1%', image: '5gm3hywheth2ingvv76zo67i169t', color: '#efe2ff' },
  { step: 'Moisturize', brand: 'Anua', name: 'PDRN Hyaluronic Acid 100 Moisturizing Cream', image: 'ouw6w8aafublyngksxbj5x3yvnye', color: '#ffded1' },
]

export function LandingPage() {
  const isAuthenticated = useAuthStore((state) => !!state.accessToken)
  const [selected, setSelected] = useState(0)
  const item = shelf[selected]
  const productLink = '/products?q=' + encodeURIComponent(item.name)

  return (
    <div className="space-y-5 pb-8">
      <section className="grid overflow-hidden rounded-[1.75rem] bg-[#191d32] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12">
          <h1 className="max-w-lg text-5xl font-semibold leading-[0.96] tracking-[-0.05em] text-white sm:text-7xl">
            A closer look at your <span className="font-serif font-normal italic text-[#b9c7ff]">skincare.</span>
          </h1>
          <p className="mt-6 max-w-md leading-7 text-slate-300">
            Explore the ingredients in your daily routine and check products against your skin profile.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/products" className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-semibold text-primary-900 hover:bg-primary-100">
              Browse products <ArrowRight size={17} />
            </Link>
            <Link to={isAuthenticated ? '/dashboard' : '/register'} className="font-medium text-white underline decoration-primary-400 underline-offset-4">
              {isAuthenticated ? 'My routine' : 'Create a skin profile'}
            </Link>
          </div>
        </div>

        <div className="flex flex-col p-5 transition-colors duration-300 motion-reduce:transition-none sm:p-8" style={{ backgroundColor: item.color }}>
          <div role="group" aria-label="Explore a routine step" className="flex flex-wrap gap-1 self-start rounded-xl bg-white/80 p-1">
            {shelf.map((entry, index) => (
              <button key={entry.step} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}
                className={'rounded-lg px-3 py-2 text-sm font-medium sm:px-4 ' + (index === selected ? 'bg-primary-800 text-white' : 'text-gray-700 hover:bg-white')}>
                {entry.step}
              </button>
            ))}
          </div>
          <Link to={productLink} aria-live="polite" className="group mt-3 flex flex-1 flex-col rounded-2xl focus-visible:outline-offset-4">
            <div className="relative isolate grid h-72 place-items-center sm:h-80">
              <div aria-hidden="true" className="absolute inset-x-[15%] bottom-5 top-9 -rotate-6 rounded-2xl border border-white/90 bg-white/55" />
              <img key={item.image} src={'https://storage.skinsort.com/' + item.image} alt=""
                className="relative h-[88%] max-w-[85%] object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:group-hover:-rotate-3" />
            </div>
            <div className="mt-2 flex items-center justify-between gap-4 border-t border-black/15 pt-4 text-primary-900">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest">{item.brand}</p>
                <h2 className="mt-1 text-xl font-semibold">{item.name}</h2>
              </div>
              <ArrowUpRight className="h-6 w-6 shrink-0" />
            </div>
          </Link>
        </div>
      </section>

      <nav aria-label="Skincare tools" className="grid gap-4 sm:grid-cols-2">
        <Link to="/products" className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 hover:border-primary-300">
          <ShieldCheck className="h-7 w-7 shrink-0 text-primary-700" />
          <div className="flex-1"><h2 className="font-semibold">Ingredient analysis</h2><p className="mt-1 text-sm text-gray-600">Open a product to read its full ingredient list.</p></div>
          <ArrowRight size={18} />
        </Link>
        <Link to={isAuthenticated ? '/compatibility' : '/login'} className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 hover:border-primary-300">
          <GitCompare className="h-7 w-7 shrink-0 text-primary-700" />
          <div className="flex-1"><h2 className="font-semibold">Compatibility checker</h2><p className="mt-1 text-sm text-gray-600">{isAuthenticated ? 'Compare products in your routine.' : 'Sign in to compare products in your routine.'}</p></div>
          <ArrowRight size={18} />
        </Link>
      </nav>
    </div>
  )
}
