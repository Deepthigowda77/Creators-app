export const DEMO_TODAY = new Date(2026, 9, 5) // Oct 5, 2026 (matches the designs)

export const initialRequests = [
  {
    id: 1, name: 'Priya Sharma', handle: '@priya.wellness', type: 'Video', mins: 30, price: '₹1,500',
    expires: '22h', day: 'THU', dateNum: 8, when: 'Thu, Oct 8 · 4:00 – 4:30 PM', time: '4:00 – 4:30 PM',
    tag: 'First-time booking', since: 'Fan since Aug 2026',
    other: '1 other request for this time · the first one you accept gets the slot',
    message: 'Excited to chat about my wellness routine — first time booking! I\'d love tips on building a morning habit.',
  },
  {
    id: 2, name: 'Rohan Mehta', handle: '@rohan.lifts', type: 'Voice', mins: 15, price: '₹800',
    expires: '40h', day: 'FRI', dateNum: 9, when: 'Fri, Oct 9 · 11:00 – 11:15 AM', time: '11:00 – 11:15 AM',
    tag: 'Booked 2 calls before', since: 'Fan since Jun 2026', other: null,
    message: 'Quick fitness Q&A, following up on your last reel.',
  },
]

export const initialUpcoming = [
  { id: 'u1', day: 'TODAY', date: 5, name: 'Kabir Singh', meta: '4:00 – 4:30 PM · Video · 30 min · ₹1,500', today: true },
  { id: 'u2', day: 'WED', date: 7, name: 'Ananya Rao', meta: '6:00 – 6:15 PM · Voice · 15 min · ₹800' },
  { id: 'u3', day: 'SAT', date: 10, name: 'Meera Iyer', meta: '12:00 – 12:30 PM · Video · 30 min · ₹1,500' },
]

// calls booked in the future (used by the "Add unavailable days" warning)
export const bookedCalls = [
  { name: 'Ananya Rao', date: new Date(2026, 9, 21), when: 'Wed, Oct 21 · 6:00 PM · Voice' },
  { name: 'Manaswith', date: new Date(2026, 9, 22), when: 'Thu, Oct 22 · 3:00 PM · Video' },
]