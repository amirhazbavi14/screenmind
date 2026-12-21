import { useEffect, useState } from 'react'
import type { Event } from '../App'

export default function Timeline() {
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    fetch('/api/recent?limit=30')
      .then((r) => r.json())
      .then((d) => setEvents(d.results || []))
      .catch(() => {})
  }, [])

  return (
    <div className="timeline">
      {events.map((e) => (
        <div key={e.id} className="card">
          <div className="card-head">
            <b>{e.app || '?'}</b>
            <small>{new Date(e.ts * 1000).toLocaleString()}</small>
          </div>
          <div className="card-title">{e.title}</div>
          <div className="card-text">{(e.text || '').slice(0, 240)}</div>
        </div>
      ))}
      {events.length === 0 && <div className="card">No events yet.</div>}
    </div>
  )
}
