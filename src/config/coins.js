// Coin packages, shown in this order. Edit name, amount, price, image and buy url here.

// Currency for coin prices only (Bangladeshi taka).
export const COIN_CURRENCY = { prefix: '৳', suffix: '' }
export const formatCoinPrice = (price) => `${COIN_CURRENCY.prefix}${price}${COIN_CURRENCY.suffix}`

// color sets the card accent. badge is optional ('' for none).
export const COIN_PACKAGES = [
  { id: 'starter', name: 'STARTER', coins: 25, price: 20, color: '#e0a06a', badge: '', image: '/images/coins/starter.svg', url: 'https://discord.com/channels/1425544005650874469/1576862225183023234' },
  { id: 'silver', name: 'SILVER', coins: 50, price: 40, color: '#cbd5e1', badge: '', image: '/images/coins/silver.svg', url: 'https://discord.com/channels/1425544005650874469/1576862225183023234' },
  { id: 'gold', name: 'GOLD', coins: 75, price: 60, color: '#fbbf24', badge: '', image: '/images/coins/gold.svg', url: 'https://discord.com/channels/1425544005650874469/1576862225183023234' },
  { id: 'diamond', name: 'DIAMOND', coins: 100, price: 80, color: '#67e8f9', badge: '', image: '/images/coins/diamond.svg', url: 'https://discord.com/channels/1425544005650874469/1576862225183023234' },
  { id: 'legendary', name: 'LEGENDARY', coins: 125, price: 100, color: '#c084fc', badge: 'BIGGEST PACK', image: '/images/coins/legendary.svg', url: 'https://discord.com/channels/1425544005650874469/1576862225183023234' },
]
