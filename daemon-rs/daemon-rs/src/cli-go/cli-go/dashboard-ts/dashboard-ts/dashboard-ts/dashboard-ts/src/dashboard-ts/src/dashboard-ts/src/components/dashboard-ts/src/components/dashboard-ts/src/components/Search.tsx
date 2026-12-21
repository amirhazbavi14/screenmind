import { useState } from 'react'
import type { Event } from '../App'

export default function Search() {
  const [q, setQ] = useState('')
  const [mode, setMode] = useState<'hybrid' | 'fts' | 'semantic'>('hybrid')
  const [results, setResults] = useState<Event[]>([])
  const [loading, setLoading] = useState(false)

  async function run(e: React.FormEvent) {
    e.preventDefault()
    if (!q.trim()) return
    setLoading(true)
    try {
      const endpoint = mode === 'fts' ? 'fts' : mode === 'semantic' ? 'semantic' : 'search'
      const r = await fetch(`/api/${endpoint}?q=${encodeURIComponent(q)}&limit=25`)
      const d = await r.json()
      setResults(d.results || [])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search">
      <form onSubmit={run} className="search-bar">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search your screen history…"
        />
        <select value={mode} onChange={(e) => setMode(e.target.value as any)}>
          <option value="hybrid">Hybrid</option>
          <option value="fts">Full-text</option>
          <option value="semantic">Semantic</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? '…' : 'Search'}
        </button>
      </form>
      <div className="results">
        {results.map((r) => (
          <div key={r.id} className="card">
            <div className="card-head">
              <b>{r.app || '?'}</b>
              <small>{r.source}</small>
            </div>
            <div className="card-title">{r.title}</div>
            <div className="card-text">{(r.text || '').slice(0, 240)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
