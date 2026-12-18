import { useEffect, useState } from 'react'
import './App.css'
import AnsichtBuecherFilme from './components/AnsichtBuecherFilme'
import AnsichtDatenauswertung from './components/AnsichtDatenauswertung'
import WerkFormular from './components/WerkFormular'
import type { Werk } from './types'

const API_URL = 'http://localhost:8000'

function App() {
  const [werkeListe, setWerkeListe] = useState<Werk[]>([])
  const [aktiverTab, setAktiverTab] = useState<'buecherFilme' | 'datenauswertung' | 'neu'>(
    'buecherFilme',
  )
  const [werkZumBearbeiten, setWerkZumBearbeiten] = useState<Werk | null>(null)
  const [ausgewaehlteId, setAusgewaehlteId] = useState<number | null>(null)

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
      setAusgewaehlteId(gespeichertesWerk.id)
      setWerkZumBearbeiten(null)
      setAktiverTab('buecherFilme')
    } catch (error) {
      console.error('Werk konnte nicht angelegt werden:', error)
    }
  }

  async function handleUpdate(id: number, daten: Omit<Werk, 'id'>) {
    try {
      const response = await fetch(`${API_URL}/werke/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(daten),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const gespeichertesWerk: Werk = await response.json()
      setWerkeListe((prev) =>
        prev.map((werk) => (werk.id === id ? gespeichertesWerk : werk)),
      )
      setAusgewaehlteId(gespeichertesWerk.id)
      setWerkZumBearbeiten(null)
      setAktiverTab('buecherFilme')
    } catch (error) {
      console.error('Werk konnte nicht aktualisiert werden:', error)
    }
  }

  function handleEdit(werk: Werk) {
    setWerkZumBearbeiten(werk)
    setAktiverTab('neu')
  }

  function handleAbbrechen() {
    setWerkZumBearbeiten(null)
    setAktiverTab('buecherFilme')
  }

  async function handleDelete(id: number) {
    try {
      const response = await fetch(`${API_URL}/werke/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setWerkeListe((prev) => prev.filter((werk) => werk.id !== id))
      setAusgewaehlteId((prev) => (prev === id ? null : prev))
    } catch (error) {
      console.error('Werk konnte nicht gelöscht werden:', error)
    }
  }

  const tabs = [
    { id: 'buecherFilme', label: 'Bücher/Filme' },
    { id: 'datenauswertung', label: 'Datenauswertung' },
    { id: 'neu', label: '+' },
  ] as const

  return (
    <div className="app">
      <div className="karten-bereich">
        <nav className="tabs" aria-label="Ansichten">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab ${aktiverTab === tab.id ? 'aktiv' : ''}`}
              onClick={() => {
                setWerkZumBearbeiten(null)
                setAktiverTab(tab.id)
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <header>
          <h1>THE NOT AT ALL PUBLIC LIBRARY</h1>
        </header>
        <main>
          {aktiverTab === 'buecherFilme' && (
            <AnsichtBuecherFilme
              werke={werkeListe}
              ausgewaehlteId={ausgewaehlteId}
              onSelect={setAusgewaehlteId}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
          {aktiverTab === 'datenauswertung' && <AnsichtDatenauswertung />}
          {aktiverTab === 'neu' && (
            <WerkFormular
              key={werkZumBearbeiten?.id ?? 'neu'}
              werkZumBearbeiten={werkZumBearbeiten}
              onAdd={handleAdd}
              onUpdate={handleUpdate}
              onAbbrechen={handleAbbrechen}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
