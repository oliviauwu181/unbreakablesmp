// Store ranks, shown in this order. Edit prices, perks, colours and buy links here.

// The price unit is set in currency.js.

// Replace each url with that rank's real checkout link.
export const RANKS = [
  {
    id: 'knight', name: 'KNIGHT', price: 80, color: '#fb923c',
    prefix: 'KNIGHT', homes: '5 Homes', kit: 'Kit Knight',
    description: 'Begin your legacy with the Knight prefix and kit.',
    commands: ['/Nick', '/Back', '/Recipe', '/Feed', '/Disposal'],
    url: 'https://discord.com/channels/1425544005650874469/1576862155951710228',
  },
  {
    id: 'lord', name: 'LORD', price: 100, color: '#4ade80',
    prefix: 'LORD', homes: '10 Homes', kit: 'Kit Lord',
    description: 'More homes, plus /Near and /Craft.',
    commands: ['/Nick', '/Back', '/Recipe', '/Feed', '/Disposal', '/Near', '/Craft'],
    url: 'https://discord.com/channels/1425544005650874469/1576862155951710228',
  },
  {
    id: 'paladin', name: 'PALADIN', price: 120, color: '#22d3ee',
    prefix: 'PALADIN', homes: 'Unlimited Homes', kit: 'Kit Paladin',
    description: 'Unlimited homes, plus /Enderchest and /Time.',
    commands: ['/Nick', '/Back', '/Recipe', '/Feed', '/Disposal', '/Near', '/Craft', '/Enderchest', '/Time'],
    url: 'https://discord.com/channels/1425544005650874469/1576862155951710228',
  },
  {
    id: 'duke', name: 'DUKE', price: 140, color: '#f87171',
    prefix: 'DUKE', homes: 'Unlimited Homes', kit: 'Kit Duke',
    description: 'Everything listed for Paladin, plus /Heal and /Fly.',
    commands: ['/Nick', '/Back', '/Recipe', '/Feed', '/Disposal', '/Near', '/Craft', '/Enderchest', '/Time', '/Heal', '/Fly'],
    url: 'https://discord.com/channels/1425544005650874469/1576862155951710228',
  },
  {
    id: 'king', name: 'KING', price: 160, color: '#fde047',
    prefix: 'KING', homes: 'Unlimited Homes', kit: 'Kit King',
    description: 'The full command list, including /Weather and /Repair.',
    commands: ['/Nick', '/Back', '/Recipe', '/Feed', '/Disposal', '/Near', '/Craft', '/Enderchest', '/Time', '/Heal', '/Fly', '/Weather', '/Repair'],
    url: 'https://discord.com/channels/1425544005650874469/1576862155951710228',
  },
]
