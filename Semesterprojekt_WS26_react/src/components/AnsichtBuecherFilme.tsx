import { useState } from 'react'
import Suchzeile from './Suchzeile'
import WerkListe from './WerkListe'
import WerkDetail from './WerkDetail'
import type { Werk } from '../types'

type Props = {
  werke: Werk[]
  onDelete: (id: number) => void
}

function AnsichtBuecherFilme({ werke, onDelete }: Props) {
  const [suchbegriff, setSuchbegriff] = useState('')
  const [ausgewaehlteId, setAusgewaehlteId] = useState<number | null>(werke[0]?.id ?? null)

  const q = suchbegriff.trim().toLowerCase()
  const gefilterteWerke = werke
    .filter((werk) => werk.titel.toLowerCase().includes(q))
    .sort((a, b) => a.titel.localeCompare(b.titel, 'de', { sensitivity: 'base' }))

  const ausgewaehltesWerk =
    gefilterteWerke.find((werk) => werk.id === ausgewaehlteId) ?? gefilterteWerke[0] ?? null

  return (
    <section className="ansicht">
      <Suchzeile value={suchbegriff} onChange={setSuchbegriff} />
      <div className="buecher-filme-layout">
        <WerkListe
          werke={gefilterteWerke}
          ausgewaehlteId={ausgewaehltesWerk?.id ?? null}
          onSelect={(werk) => setAusgewaehlteId(werk.id)}
        />
        {ausgewaehltesWerk && <WerkDetail werk={ausgewaehltesWerk} onDelete={onDelete} />}
      </div>
    </section>
  )
}

export default AnsichtBuecherFilme
