import SterneRating from './SterneRating'
import type { Werk } from '../types'

type Props = {
  werk: Werk
  onDelete: (id: number) => void
  onEdit: (werk: Werk) => void
}

function WerkDetail({ werk, onDelete, onEdit }: Props) {
  return (
    <article className="werk-detail">
      <div className="werk-detail-inhalt">
        <h3>
          <span className="art-kuerzel" aria-hidden="true">
            {werk.art === 'Buch' ? 'B' : 'F'}
          </span>{' '}
          {werk.titel}
        </h3>
        <p>Art: {werk.art}</p>
        <p>Genre: {werk.genre}</p>
        <p>Autor/Regisseur: {werk.autor}</p>
        <p>Review: {werk.review}</p>
        <p className="rating">
          <SterneRating wert={werk.rating} />
        </p>
        <p>Gelesen/Gesehen: {werk.gelesen ? 'Ja' : 'Nein'}</p>
        <p>In Besitz: {werk.imBesitz ? 'Ja' : 'Nein'}</p>
      </div>
      <div className="werk-detail-aktionen">
        <button type="button" onClick={() => onEdit(werk)}>Bearbeiten</button>
        <button type="button" onClick={() => onDelete(werk.id)}>
          Löschen
        </button>
      </div>
    </article>
  )
}

export default WerkDetail
