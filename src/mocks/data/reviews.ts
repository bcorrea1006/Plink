import type { Review } from '../../types/review'

export const reviews: Review[] = [
  {
    id: '1',
    pianoID: '1',
    userID: '1',
    username: 'Art Tatum',
    profilePicture: '',
    rating: 5,
    tuning: 50,
    access: 'public',
    notes: 'the most basic piano imaginable.',
    images: ['https://img1.jpg'],
    createdAt: '2026-10-01T14:30:00Z'
  },
  {
    id: '2',
    pianoID: '2',
    userID: '1',
    username: 'Thelonious Monk',
    profilePicture: '',
    rating: 3,
    tuning: 65,
    access: 'restricted',
    notes: 'meh. I dropped my grilled cheese on it.',
    images: ['https://cheese.jpg'],
    createdAt: '2026-10-01T14:30:00Z'
  },
  {
    id: '3',
    pianoID: '3',
    userID: '1',
    username: 'Bill Evans',
    profilePicture: '',
    rating: 2,
    tuning: 20,
    access: 'public',
    notes: 'so bad that I wont even add a picture of it.',
    images: [],
    createdAt: '2026-10-07T09:15:00Z',
  },
]