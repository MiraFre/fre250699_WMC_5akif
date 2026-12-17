import { useState } from 'react'
import type { Werk } from '../types'

type Props = {
  onAdd: (werk: Omit<Werk, 'id'>) => void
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

function AnsichtNeu({ onAdd }: Props) {
  const [titel, setTitel] = useState('')
  const [genre, setGenre] = useState('')
  const [autor, setAutor] = useState('')
  const [review, setReview] = useState('')
  const [gelesen, setGelesen] = useState(false)
  const [imBesitz, setImBesitz] = useState(false)
  const [rating, setRating] = useState(3)
  const [art, setArt] = useState<'Buch' | 'Film'>('Buch')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const saubererTitel = titel.trim()
    if (!saubererTitel) return

    onAdd({
      titel: saubererTitel,
      genre: genre.trim(),
      autor: autor.trim(),
      review: review.trim(),
      gelesen,
      imBesitz,
      rating: Math.min(5, Math.max(1, rating)),
      art,
    })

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
        <label>
          Titel *
          <input
            type="text"
            value={titel}
            onChange={(e) => setTitel(e.target.value)}
            required
          />
        </label>
        <label>
          Art
          <select value={art} onChange={(e) => setArt(e.target.value as 'Buch' | 'Film')}>
            <option value="Buch">Buch</option>
            <option value="Film">Film</option>
          </select>
        </label>
        <label>
          Genre
          <select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">– bitte wählen –</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <label>
          Autor/Regisseur
          <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} />
        </label>
        <label>
          Review
          <textarea rows={3} value={review} onChange={(e) => setReview(e.target.value)} />
        </label>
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
        <label>
          Rating
          <input
            type="number"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          />
        </label>
        <button type="submit">Speichern</button>
      </form>
    </section>
  )
}

export default AnsichtNeu
