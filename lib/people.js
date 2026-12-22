// Name + secret link token per person. Change names freely; changing a token invalidates that person's link.
// Order matters: answers are stored by index, so don't reorder after people start submitting.
export const PEOPLE = [
  { name: 'Dorjoo', token: 'IcP0U0WD' },
  { name: 'Teema', token: 'aXSmYHrH' },
  { name: 'Esa', token: 'nA-B4KZl' },
  { name: 'Bazo', token: 'oeg3M4AG' },
  { name: 'Budmaa', token: 'itl2E_6f' },
  { name: 'Odko', token: 'HD9jOpOT' },
];

// Results open (and editing closes) at this moment, Ulaanbaatar time.
export const REVEAL_AT = process.env.REVEAL_AT || '2026-12-31T00:00:00+08:00';
export const isOpen = () => Date.now() >= Date.parse(REVEAL_AT);
export const revealLabel = new Date(REVEAL_AT).toLocaleDateString('mn-MN', { month: 'long', day: 'numeric', timeZone: 'Asia/Ulaanbaatar' });
