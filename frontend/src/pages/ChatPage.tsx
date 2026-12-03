import { FormEvent, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Send, X } from 'lucide-react'
import { useProducts } from '@/hooks/useProducts'
import { Button } from '@/components/ui'
import api from '@/lib/axios'
import type { ApiResponse, ProductSummary } from '@/types'

interface Source { id: number; name: string; brand: string; score: number; avoid: boolean; url: string | null }
interface Reply { text: string; sources: Source[]; generated: boolean }
interface Turn { question: string; reply?: Reply; failed?: boolean }

export function ChatPage() {
  const [question, setQuestion] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<ProductSummary[]>([])
  const [turns, setTurns] = useState<Turn[]>([])
  const [pending, setPending] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  const { data, isPlaceholderData } = useProducts({ q: search.trim(), size: 6 }, !!search.trim())

  useEffect(() => {
    if (turns.length) end.current?.scrollIntoView({ block: 'nearest' })
  }, [turns])

  async function ask(message: string) {
    const value = message.trim()
    if (!value || pending) return
    const previous = [...turns].reverse().find(t => t.reply)
    const previousIds = previous?.reply?.sources.map(s => s.id) ?? []
    setPending(true)
    setQuestion('')
    setTurns(prev => [...prev, { question: value }])
    try {
      const { data: result } = await api.post<ApiResponse<Reply>>('/chat', {
        message: value, selectedIds: selected.map(p => p.id), previousIds, previousQuestion: previous?.question,
      })
      setTurns(prev => [...prev.slice(0, -1), { question: value, reply: result.data }])
    } catch {
      setTurns(prev => [...prev.slice(0, -1), { question: value, failed: true }])
      setQuestion(value)
    } finally {
      setPending(false)
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    void ask(question || (selected.length ? 'Compare selected products for my profile' : ''))
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="personal-cover"><div>
        <h1 className="personal-title">Skin <em>chat.</em></h1>
        <p className="mt-3 text-sm text-slate-300">Compare ingredients and build a routine with products from the catalog.</p>
      </div></header>
      <div className="card space-y-4 p-5">
        <label htmlFor="chat-products" className="block font-semibold">Products to compare</label>
        <div className="flex flex-wrap gap-2">{selected.map(p => <button key={p.id} type="button" className="btn-outline" onClick={() => setSelected(selected.filter(s => s.id !== p.id))} aria-label={`Remove ${p.name}`}>
          {p.name} <X size={14} />
        </button>)}</div>
        {selected.length < 2 && <input id="chat-products" className="input" value={search} placeholder="Search by product or brand" onChange={e => setSearch(e.target.value)} />}
        {search.trim() && !isPlaceholderData && data && <div className="grid gap-1">
          {data.content.filter(p => !selected.some(s => s.id === p.id)).map(p =>
            <button type="button" key={p.id} className="rounded-xl px-3 py-2 text-left text-sm hover:bg-primary-50" onClick={() => { setSelected([...selected, p]); setSearch('') }}>{p.brand} · {p.name}</button>)}
          {!data.content.length && <p className="text-sm text-gray-500">No catalog matches.</p>}
        </div>}
      </div>
      <div className="space-y-4" aria-live="polite">
        {turns.map((t,i) => <div key={i} className="space-y-2">
          <p className="ml-auto w-fit max-w-[90%] break-words rounded-2xl bg-primary-800 px-4 py-3 text-white">{t.question}</p>
          <div className="card space-y-3 p-5">
            <p className="whitespace-pre-line text-sm leading-6">{t.reply?.text ?? (t.failed ? 'Could not load an answer. Send your question again.' : 'Checking catalog ingredients…')}</p>
            {t.reply && !t.reply.generated && t.reply.sources.length > 0 && <p className="text-xs text-gray-500">Gemini unavailable · catalog results</p>}
            {t.reply?.sources.map(s => <div key={s.id} className="rounded-xl bg-primary-50 p-3 text-sm text-primary-800">
              <Link to={`/products/${s.id}`} className="flex items-center justify-between gap-2 font-semibold hover:underline">
                <span>{s.brand} · {s.name}</span><ArrowUpRight size={16} />
              </Link>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
                <span>Profile match {s.score}/100</span>
                {s.avoid && <strong className="text-red-700">AVOID</strong>}
                {s.url && <a href={s.url} target="_blank" rel="noreferrer" className="underline">Brand ingredient list</a>}
              </div>
            </div>)}
          </div>
        </div>)}
        <div ref={end} />
      </div>
      <form onSubmit={submit} className="card space-y-3 p-4">
        {!turns.length && !selected.length && <div className="flex flex-wrap gap-2">{['Morning routine', 'Evening routine'].map(p =>
          <button key={p} type="button" onClick={() => void ask(p)} className="btn-outline text-xs">{p}</button>)}</div>}
        <label htmlFor="chat-question" className="sr-only">Your question</label>
        <textarea id="chat-question" className="input" rows={2} maxLength={1000} value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about your routine or compare two products…" />
        <Button type="submit" loading={pending} disabled={!question.trim() && !selected.length}><Send size={15} /> Send</Button>
      </form>
    </div>
  )
}
