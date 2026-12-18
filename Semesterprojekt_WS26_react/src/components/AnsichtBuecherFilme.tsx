import { useState } from 'react'
import Suchzeile from './Suchzeile'
import WerkListe from './WerkListe'
import WerkDetail from './WerkDetail'
import type { Werk } from '../types'

type Props = {
  werke: Werk[]
  ausgewaehlteId: number | null
  onSelect: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (werk: Werk) => void
}

function AnsichtBuecherFilme({
  werke,
  ausgewaehlteId,
  onSelect,
  onDelete,
  onEdit,
}: Props) {
  const [suchbegriff, setSuchbegriff] = useState('')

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
          onSelect={(werk) => onSelect(werk.id)}
        />
        {ausgewaehltesWerk && (
          <WerkDetail werk={ausgewaehltesWerk} onDelete={onDelete} onEdit={onEdit} />
        )}
      </div>
    </section>
  )
}

export default AnsichtBuecherFilme
