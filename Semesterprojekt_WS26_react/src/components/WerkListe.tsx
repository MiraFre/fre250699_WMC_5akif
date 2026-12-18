import type { Werk } from '../types'

type Props = {
  werke: Werk[]
  ausgewaehlteId: number | null
  onSelect: (werk: Werk) => void
}

function WerkListe({ werke, ausgewaehlteId, onSelect }: Props) {
  if (werke.length === 0) {
    return <p>Kein Werk gefunden.</p>
  }

  return (
    <ul className="werk-liste">
      {werke.map((werk) => (
        <li
          key={werk.id}
          onClick={() => onSelect(werk)}
          className={werk.id === ausgewaehlteId ? 'ausgewaehlt' : undefined}
        >
          <span className="art-kuerzel" aria-hidden="true">
            {werk.art === 'Buch' ? 'B' : 'F'}
          </span>{' '}
          <strong>{werk.titel}</strong> · {werk.autor} · {werk.genre}
        </li>
      ))}
    </ul>
  )
}

export default WerkListe
