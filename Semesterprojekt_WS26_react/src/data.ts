import type { Werk } from './types'

export const werke: Werk[] = [
  {
    id: 1,
    titel: 'The Lord of the Rings',
    genre: 'Fantasy',
    autor: 'J.R.R. Tolkien',
    review: 'Ein Klassiker der Fantasy-Literatur.',
    gelesen: true,
    imBesitz: true,
    rating: 5,
    art: 'Buch',
  },
  {
    id: 2,
    titel: 'Batman Returns',
    genre: 'Action',
    autor: 'Tim Burton',
    review: 'Düsterer Batman-Klassiker von Tim Burton.',
    gelesen: true,
    imBesitz: false,
    rating: 4,
    art: 'Film',
  },
]
