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
        username: 'Art Tatum',
        profilePicture: '',
        tuning: 75,                   // tuning
        access: 'public',             // access
        notes: 'Its painted blue!',   // notes
        images: [
          'https://tree-dither-big.jpg' // images
        ],
        createdAt: '2026-11-11T00:37:23+00:00Z'
      },
      {
        id: '9',                  // Review id
        pianoID: '1',
        userID: '1',
        username: 'Art Tatum',
        profilePicture: '',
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
        username: 'Thelonious Monk',
        profilePicture: '',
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
        username: 'Bill Evans',
        profilePicture: '',
        rating: 4,
        tuning: 80,
        access: 'public',
        notes: 'THIS IS THE BEST PIANO IVE EVER SEEN!',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-12-10T08:24:00-08:00'
      },
      {
        id: '5',
        pianoID: '3',
        userID: '2',
        username: 'Thelonious Monk',
        profilePicture: '',
        rating: 5,
        tuning: 75,
        access: 'restricted',
        notes: 'This piano saved my life.',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-10-31T18:45:00Z'
      },
      {
        id: '7',
        pianoID: '3',
        userID: '5',
        username: 'Dave Brubeck',
        profilePicture: '',
        rating: 3,
        tuning: 70,
        access: 'private',
        notes: 'Carl for president!',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-11-17T13:00:00-08:00'
      },
      {
        id: '6',
        pianoID: '3',
        userID: '4',
        username: 'Ryo Fukui',
        profilePicture: '',
        rating: 3,
        tuning: 70,
        access: 'restricted',
        notes: 'カールだよ。何と言えばいいかな。',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2026-11-17T13:36:00-08:00'
      },
      {
        id: '8',
        pianoID: '3',
        userID: '6',
        username: 'Hoagy Carmichael',
        profilePicture: '',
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
      {
        id: '4',
        pianoID: '3',
        userID: '1',
        username: 'Art Tatum',
        profilePicture: '',
        rating: 3.5,
        tuning: 82,
        access: 'public',
        notes: 'Pretty good piano. I met a little old woman while playing ' +
        ' and she told me that this piano has a dark history. Apparently the ' +
        ' guy that made the piano went mad and burned down his whole shop. ' +
        ' Only this piano survived for some strange reason... Oh well!!',
        images: [
          'https://godly-piano.png',
          'https://img2.jpg-or-something'
        ],
        createdAt: '2025-11-10T01:45:58+00:00'
      },
    ]
  },
]