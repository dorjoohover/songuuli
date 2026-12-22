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

// Secret for the organizer's page (/?admin=...), where the "everyone is done" button opens the results.
export const ADMIN_TOKEN = 'MXihOttcCl9c';
