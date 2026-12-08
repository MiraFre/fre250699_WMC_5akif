import './App.css'
import AnsichtBuecherFilme from './components/AnsichtBuecherFilme'
import AnsichtDatenauswertung from './components/AnsichtDatenauswertung'
import AnsichtNeu from './components/AnsichtNeu'
import { werke } from './data'

function App() {
  return (
    <div className="app">
      <header>
        <h1>Heimbibliothek</h1>
      </header>
      <main>
        <AnsichtBuecherFilme werke={werke} />
        <AnsichtDatenauswertung />
        <AnsichtNeu />
      </main>
    </div>
  )
}

export default App
