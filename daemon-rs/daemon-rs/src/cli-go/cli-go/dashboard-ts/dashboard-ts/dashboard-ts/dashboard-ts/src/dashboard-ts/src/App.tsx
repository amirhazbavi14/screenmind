import { useEffect, useState } from 'react'
import Search from './components/Search'
import Timeline from './components/Timeline'
import Stats from './components/Stats'

export type Event = {
  id: number
  ts: number
  app: string
  title: string
  text: string
  score?: number
  source?: string
}

export default function App() {
  const [tab, setTab] = useState<'search' | 'timeline'>('timeline')

  return (
    <div className="app">
      <header className="header">
        <h1>🧠 ScreenMind</h1>
        <nav className="nav">
          <button
            className={tab === 'timeline' ? 'active' : ''}
            onClick={() => setTab('timeline')}
          >
            Timeline
          </button>
          <button
            className={tab === 'search' ? 'active' : ''}
            onClick={() => setTab('search')}
          >
            Search
          </button>
        </nav>
      </header>
      <main className="main">
        <Stats />
        {tab === 'timeline' ? <Timeline /> : <Search />}
      </main>
    </div>
  )
}
