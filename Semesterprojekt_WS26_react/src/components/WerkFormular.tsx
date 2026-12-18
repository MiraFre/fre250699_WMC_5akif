import { useState } from 'react'
import SterneRating from './SterneRating'
import type { Werk } from '../types'

type Props = {
  werkZumBearbeiten?: Werk | null
  onAdd: (werk: Omit<Werk, 'id'>) => void
  onUpdate: (id: number, werk: Omit<Werk, 'id'>) => void
  onAbbrechen: () => void
}

const GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Biography',
  'Documentary',
  'Drama',
  'Fantasy',
  'Historical',
  'Horror',
  'Comedy',
  'Crime',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Western',
]

function WerkFormular({ werkZumBearbeiten, onAdd, onUpdate, onAbbrechen }: Props) {
  const [titel, setTitel] = useState(werkZumBearbeiten?.titel ?? '')
  const [genre, setGenre] = useState(werkZumBearbeiten?.genre ?? '')
  const [autor, setAutor] = useState(werkZumBearbeiten?.autor ?? '')
  const [review, setReview] = useState(werkZumBearbeiten?.review ?? '')
  const [gelesen, setGelesen] = useState(werkZumBearbeiten?.gelesen ?? false)
  const [imBesitz, setImBesitz] = useState(werkZumBearbeiten?.imBesitz ?? false)
  const [rating, setRating] = useState(werkZumBearbeiten?.rating ?? 3)
  const [art, setArt] = useState<'Buch' | 'Film'>(werkZumBearbeiten?.art ?? 'Buch')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const saubererTitel = titel.trim()
    if (!saubererTitel) return

    const daten = {
      titel: saubererTitel,
      genre: genre.trim(),
      autor: autor.trim(),
      review: review.trim(),
      gelesen,
      imBesitz,
      rating: Math.min(5, Math.max(1, rating)),
      art,
    }

    if (werkZumBearbeiten) {
      onUpdate(werkZumBearbeiten.id, daten)
    } else {
      onAdd(daten)
    }

    setTitel('')
    setGenre('')
    setAutor('')
    setReview('')
    setGelesen(false)
    setImBesitz(false)
    setRating(3)
    setArt('Buch')
  }

  return (
    <section className="ansicht">
      <form className="formular" onSubmit={handleSubmit}>
        <div className="formular-felder">
          <div className="formular-spalte">
            <label>
              <input
                type="text"
                aria-label="Titel"
                placeholder="z. B. The Hobbit *"
                value={titel}
                onChange={(e) => setTitel(e.target.value)}
                required
              />
            </label>
            <label>
              <input
                type="text"
                aria-label="Autor/Regisseur"
                placeholder="z. B. J.R.R. Tolkien"
                value={autor}
                onChange={(e) => setAutor(e.target.value)}
              />
            </label>
          </div>
          <div className="formular-spalte">
            <div className="formular-art">
              <div className="formular-radios">
                <label className="formular-radio">
                  <input
                    type="radio"
                    name="art"
                    checked={art === 'Buch'}
                    onChange={() => setArt('Buch')}
                  />{' '}
                  Buch
                </label>
                <label className="formular-radio">
                  <input
                    type="radio"
                    name="art"
                    checked={art === 'Film'}
                    onChange={() => setArt('Film')}
                  />{' '}
                  Film
                </label>
              </div>
            </div>
            <label>
              <select
                aria-label="Genre"
                className={genre ? undefined : 'select-placeholder'}
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="">Genre wählen</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
            <div className="formular-optionen">
              <label>
                <input
                  type="checkbox"
                  checked={gelesen}
                  onChange={(e) => setGelesen(e.target.checked)}
                />{' '}
                Gelesen/Gesehen
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={imBesitz}
                  onChange={(e) => setImBesitz(e.target.checked)}
                />{' '}
                In Besitz
              </label>
            </div>
          </div>
          <label className="formular-review">
            <textarea
              aria-label="Review"
              placeholder="z. B. Ein klassischer Fantasy-Roman …"
              rows={3}
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
          </label>
          <div className="formular-rating">
            <SterneRating wert={rating} onChange={setRating} />
          </div>
        </div>
        <div className="formular-aktionen">
          <button type="submit">Speichern</button>
          <button type="button" className="button-sekundaer" onClick={onAbbrechen}>
            Abbrechen
          </button>
        </div>
      </form>
    </section>
  )
}

export default WerkFormular
