// Add, remove or edit voting sites here. The UI updates automatically.
//   name : platform name
//   url  : your vote page (anything containing "example.com" is treated as a placeholder)
//   icon : any icon from https://lucide.dev (import it below)
//   logo : optional image path, e.g. '/images/my-logo.png' (used instead of icon)
import { Trophy, Star, Globe, Crown } from 'lucide-react'

export const VOTE_LINKS = [
  { id: 'vote-1', name: 'Vote Site One', url: 'https://example.com/vote-1', icon: Trophy, logo: '' },
  { id: 'vote-2', name: 'Vote Site Two', url: 'https://example.com/vote-2', icon: Star, logo: '' },
  { id: 'vote-3', name: 'Vote Site Three', url: 'https://example.com/vote-3', icon: Globe, logo: '' },
  { id: 'vote-4', name: 'Vote Site Four', url: 'https://example.com/vote-4', icon: Crown, logo: '' },
]
