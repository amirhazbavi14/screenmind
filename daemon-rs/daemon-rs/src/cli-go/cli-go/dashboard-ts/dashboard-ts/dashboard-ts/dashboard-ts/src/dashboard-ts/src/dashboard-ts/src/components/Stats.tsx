import { useEffect, useState } from 'react'

type Stats = { events: number; sessions: number; rules: number; actions: number }

export default function Stats() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {})
  }, [])

  if (!stats) return null

  return (
    <div className="stats">
      <div className="stat"><span>{stats.events}</span><small>events</small></div>
      <div className="stat"><span>{stats.sessions}</span><small>sessions</small></div>
      <div className="stat"><span>{stats.rules}</span><small>rules</small></div>
      <div className="stat"><span>{stats.actions}</span><small>actions</small></div>
    </div>
  )
}
