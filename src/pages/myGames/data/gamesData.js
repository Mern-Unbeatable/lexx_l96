export const hostedGames = [
  {
    id: 1,
    course: 'Sunningdale Golf Club',
    date: 'Saturday 19 Jul',
    time: '08:30',
    pending: 2,
    requests: [
      {
        id: 'r1',
        initials: 'TB',
        name: 'Tom B.',
        age: 42,
        handicap: 12,
        rating: 4.7,
        reviews: 3,
        message: 'Looking forward to a good round!',
      },
      {
        id: 'r2',
        initials: 'SM',
        name: 'Sarah M.',
        age: 38,
        handicap: 8,
        rating: null,
        reviews: 0,
        message: 'Happy to share a buggy if needed.',
      },
    ],
  },
  {
    id: 2,
    course: 'Wentworth Club',
    date: 'Sunday 20 Jul',
    time: '09:15',
    pending: 1,
    requests: [
      {
        id: 'r3',
        initials: 'JK',
        name: 'James K.',
        age: 45,
        handicap: 14,
        rating: 4.2,
        reviews: 5,
        message: 'Prefer walking if the weather holds.',
      },
    ],
  },
]

export const myJoinRequests = [
  {
    id: 101,
    course: 'Walton Heath Golf Club',
    date: 'Saturday 26 Jul',
    time: '07:50',
    location: 'Tadworth, Surrey',
    status: 'accepted',
    message: 'Happy to join — can arrive 20 mins early.',
    host: {
      id: 'h1',
      initials: 'JH',
      name: 'James H.',
      age: 41,
      handicap: 9,
      rating: 4.8,
      reviews: 12,
    },
  },
  {
    id: 102,
    course: 'The Berkshire',
    date: 'Sunday 27 Jul',
    time: '09:00',
    location: 'Ascot, Berkshire',
    status: 'pending',
    message: 'Looking for a steady fourball — handicap 14.',
    host: {
      id: 'h2',
      initials: 'AL',
      name: 'Amy L.',
      age: 36,
      handicap: 11,
      rating: 4.5,
      reviews: 6,
    },
  },
  {
    id: 103,
    course: "St George's Hill",
    date: 'Friday 1 Aug',
    time: '08:15',
    location: 'Weybridge, Surrey',
    status: 'pending',
    message: 'Would love to play this course.',
    host: {
      id: 'h3',
      initials: 'MK',
      name: 'Mark K.',
      age: 48,
      handicap: 15,
      rating: null,
      reviews: 0,
    },
  },
]

export const pastHostedGames = [
  {
    id: 3,
    course: "Royal St George's",
    date: 'Friday 4 Jul',
    time: '07:45',
    pending: 0,
    needsReview: true,
    requests: [],
  },
]

export const pastJoinedGames = [
  {
    id: 201,
    course: 'Walton Heath Golf Club',
    date: 'Saturday 12 Jul',
    time: '08:00',
    location: 'Tadworth, Surrey',
    status: 'accepted',
    message: 'Great round, thanks for hosting.',
    canChat: true,
    host: {
      id: 'h1',
      initials: 'JH',
      name: 'James H.',
      age: 41,
      handicap: 9,
      rating: 4.8,
      reviews: 12,
    },
  },
]

/** @deprecated Use pastHostedGames */
export const pastGames = pastHostedGames
