import type { PianoDetail } from "../../types/piano"

export const pianos: PianoDetail[]  = [
  // piano 1
  {
    id: '1',                      // piano id
    name: 'Piano near red door',  // name
    location: [47.665, -122.335],             // location
    reviews: [
      {
        id: '1',                  // Review id
        pianoID: '1',
        userID: '1',
        rating: 5,                    // rating
        tuning: 75,                   // tuning
        access: 'public',             // access
        notes: 'Its painted blue!',   // notes
        images: [
          'https://tree-dither-big.jpg' // images
        ],
        createdAt: '2026-10-01T14:30:00Z'
      }
    ],
  },
  // piano 2 (no images)
  {
    id: '2',
    name: 'Piano by office suply shop',
    location: [47.685, -122.38],
    reviews: [
      {
        id: '1',
        pianoID: '2',
        userID: '2',
        rating: 3,
        tuning: 47,
        access: 'public',
        notes: 'A litle out of tune :(',
        images: [],
        createdAt: '2026-10-01T14:30:00Z'
      }
    ],
  },
  // piano 3 (they named it Carl)
  {
    id: '3',
    name: 'Carl',
    location: [47.685, -122.335],
    reviews: [
      {
        id: '3',
        pianoID: '3',
        userID: '3',
        rating: 4,
        tuning: 80,
        access: 'public',
        notes: 'THIS IS THE BEST PIANO IVE EVER SEEN!',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-07T09:15:00Z'
      },
      {
        id: '4',
        pianoID: '3',
        userID: '1',
        rating: 3.5,
        tuning: 82,
        access: 'public',
        notes: 'Pretty good piano',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-01T14:30:00Z'
      },
      {
        id: '5',
        pianoID: '3',
        userID: '2',
        rating: 5,
        tuning: 75,
        access: 'restricted',
        notes: 'This piano saved my life.',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-12T18:45:00Z'
      },
      {
        id: '6',
        pianoID: '3',
        userID: '4',
        rating: 3,
        tuning: 70,
        access: 'restricted',
        notes: 'its Carl. What can I say?',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-12T18:45:00Z'
      },
      {
        id: '7',
        pianoID: '3',
        userID: '5',
        rating: 3,
        tuning: 70,
        access: 'private',
        notes: 'Carl for president!',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-12T18:45:00Z'
      },
      {
        id: '8',
        pianoID: '3',
        userID: '6',
        rating: 3,
        tuning: 70,
        access: 'private',
        notes: 'Sonorous tone and beautiful melodies.',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-12T18:45:00Z'
      },
    ]
  },
]