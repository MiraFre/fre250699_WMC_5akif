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

export const startwerke: Werk[] = [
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
  {
    id: 3,
    titel: 'Star Wars Episode IV',
    genre: 'Sci-Fi',
    autor: 'George Lucas',
    review: 'Der Beginn der Star-Wars-Saga.',
    gelesen: true,
    imBesitz: true,
    rating: 5,
    art: 'Film',
  },
  {
    id: 4,
    titel: 'Star Wars Episode V',
    genre: 'Sci-Fi',
    autor: 'George Lucas',
    review: 'Dunkler und emotionaler zweiter Teil.',
    gelesen: true,
    imBesitz: true,
    rating: 4,
    art: 'Film',
  },
  {
    id: 5,
    titel: 'Star Wars Episode VI',
    genre: 'Sci-Fi',
    autor: 'George Lucas',
    review: 'Epischer Abschluss der Original-Trilogie.',
    gelesen: true,
    imBesitz: false,
    rating: 5,
    art: 'Film',
  },
  {
    id: 6,
    titel: 'The Hobbit',
    genre: 'Fantasy',
    autor: 'J.R.R. Tolkien',
    review: 'Abenteuerliche Reise nach Mittelerde.',
    gelesen: true,
    imBesitz: true,
    rating: 5,
    art: 'Buch',
  },
  {
    id: 7,
    titel: 'Treasure Island',
    genre: 'Adventure',
    autor: 'Robert Louis Stevenson',
    review: 'Klassischer Piratenroman.',
    gelesen: true,
    imBesitz: false,
    rating: 5,
    art: 'Buch',
  },
  {
    id: 8,
    titel: 'Jurassic Park',
    genre: 'Sci-Fi',
    autor: 'Michael Crichton',
    review: 'Spannender Thriller über Dinosaurier.',
    gelesen: false,
    imBesitz: true,
    rating: 3,
    art: 'Buch',
  },
  {
    id: 9,
    titel: 'American Psycho',
    genre: 'Thriller',
    autor: 'Bret Easton Ellis',
    review: 'Verstörender Roman mit schwarzem Humor.',
    gelesen: false,
    imBesitz: false,
    rating: 3,
    art: 'Buch',
  },
]

export const werke: Werk[] = []
