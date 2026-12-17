import type { Werk } from '../types'

type Props = {
  werk: Werk
  onDelete: (id: number) => void
}

function WerkDetail({ werk, onDelete }: Props) {
  return (
    <article className="werk-detail">
      <h3>
        <span aria-hidden="true">{werk.art === 'Buch' ? '📖' : '🎬'}</span>{' '}
        {werk.titel}
      </h3>
      <p>Art: {werk.art}</p>
      <p>Genre: {werk.genre}</p>
      <p>Autor/Regisseur: {werk.autor}</p>
      <p>Review: {werk.review}</p>
      <p>Rating: {'★'.repeat(werk.rating)}{'☆'.repeat(5 - werk.rating)}</p>
      <p>Gelesen/Gesehen: {werk.gelesen ? 'Ja' : 'Nein'}</p>
      <p>In Besitz: {werk.imBesitz ? 'Ja' : 'Nein'}</p>
      <button type="button" onClick={() => onDelete(werk.id)}>
        Löschen
      </button>
    </article>
  )
}

export default WerkDetail
