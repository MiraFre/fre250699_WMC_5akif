import type { Werk } from '../types'

function WerkListe({ werke }: { werke: Werk[] }) {
  return (
    <ul className="werk-liste">
      {werke.map((werk) => (
        <li key={werk.id}>
          <span aria-hidden="true">{werk.art === 'Buch' ? '📖' : '🎬'}</span>{' '}
          <strong>{werk.titel}</strong> · {werk.autor} · {werk.genre}
        </li>
      ))}
    </ul>
  )
}

export default WerkListe
