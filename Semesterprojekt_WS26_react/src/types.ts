export type Werk = {
  id: number
  titel: string
  genre: string
  autor: string
  review: string
  gelesen: boolean
  imBesitz: boolean
  rating: number
  art: 'Buch' | 'Film'
}
