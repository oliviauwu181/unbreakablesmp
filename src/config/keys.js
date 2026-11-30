// Keys tab. Purchasable keys appear in this order; replace each url with its checkout link.
import { VOTE_LINKS } from './voteLinks'

export const KEYS = [
  { id: 'common', name: 'COMMON KEY', price: 50, color: '#4ade80', description: 'A key for the Common crate.', url: 'https://example.com/store/key-common' },
  { id: 'rare', name: 'RARE KEY', price: 100, color: '#22d3ee', description: 'A key for the Rare crate.', url: 'https://example.com/store/key-rare' },
  { id: 'epic', name: 'EPIC KEY', price: 150, color: '#c084fc', description: 'A key for the Epic crate.', url: 'https://example.com/store/key-epic' },
  { id: 'superior', name: 'SUPERIOR KEY', price: 200, color: '#fde047', description: 'A key for the Superior crate.', url: 'https://example.com/store/key-superior' },
]

// Not for sale: no price and no purchase url. It only opens the voting links.
export const VOTE_KEY = {
  name: 'VOTE KEY',
  color: '#f472b6',
  description: 'Not for sale. Open the voting sites and support the server.',
  // Same list as the Vote section (src/config/voteLinks.js).
  // To use a different list here, replace with: [{ id: 'a', name: 'Site', url: 'https://...' }]
  links: VOTE_LINKS,
}
