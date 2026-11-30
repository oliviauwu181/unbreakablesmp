// Unit shown with Rank and Key prices. Examples:
//   { prefix: '$', suffix: '' }    -> $80
//   { prefix: '৳', suffix: '' }    -> ৳80
//   { prefix: '', suffix: ' BDT' } -> 80 BDT
export const SERVER_CURRENCY = { prefix: '', suffix: '' }

export const formatPrice = (price) => `${SERVER_CURRENCY.prefix}${price}${SERVER_CURRENCY.suffix}`
