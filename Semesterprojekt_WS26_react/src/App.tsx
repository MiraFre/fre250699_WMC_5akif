import { useEffect, useState } from 'react'
import './App.css'
import AnsichtBuecherFilme from './components/AnsichtBuecherFilme'
import AnsichtDatenauswertung from './components/AnsichtDatenauswertung'
import AnsichtNeu from './components/AnsichtNeu'
import type { Werk } from './types'

const API_URL = 'http://localhost:8000'

function App() {
  const [werkeListe, setWerkeListe] = useState<Werk[]>([])
  const [aktiverTab, setAktiverTab] = useState<'buecherFilme' | 'datenauswertung' | 'neu'>(
    'buecherFilme',
  )

  useEffect(() => {
    const controller = new AbortController()

    async function laden() {
      try {
        const response = await fetch(`${API_URL}/werke`, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const werke: Werk[] = await response.json()
        setWerkeListe(werke)
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        console.error('Werke konnten nicht geladen werden:', error)
      }
    }

    laden()
    const interval = setInterval(laden, 30_000)

    return () => {
      clearInterval(interval)
      controller.abort()
    }
  }, [])

  async function handleAdd(neuesWerk: Omit<Werk, 'id'>) {
    try {
      const response = await fetch(`${API_URL}/werke`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(neuesWerk),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const gespeichertesWerk: Werk = await response.json()
      setWerkeListe((prev) => [...prev, gespeichertesWerk])
    } catch (error) {
      console.error('Werk konnte nicht angelegt werden:', error)
    }
  }

  async function handleDelete(id: number) {
    try {
      const response = await fetch(`${API_URL}/werke/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setWerkeListe((prev) => prev.filter((werk) => werk.id !== id))
    } catch (error) {
      console.error('Werk konnte nicht gelöscht werden:', error)
    }
  }

  const tabs = [
    { id: 'buecherFilme', label: 'Bücher/Filme' },
    { id: 'datenauswertung', label: 'Datenauswertung' },
    { id: 'neu', label: 'Neu' },
  ] as const

  return (
    <div className="app">
      <header>
        <h1>Heimbibliothek</h1>
      </header>
      <div className="karten-bereich">
        <nav className="tabs" aria-label="Ansichten">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab ${aktiverTab === tab.id ? 'aktiv' : ''}`}
              onClick={() => setAktiverTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <main>
          {aktiverTab === 'buecherFilme' && (
            <AnsichtBuecherFilme werke={werkeListe} onDelete={handleDelete} />
          )}
          {aktiverTab === 'datenauswertung' && <AnsichtDatenauswertung />}
          {aktiverTab === 'neu' && <AnsichtNeu onAdd={handleAdd} />}
        </main>
      </div>
    </div>
  )
}

export default App
