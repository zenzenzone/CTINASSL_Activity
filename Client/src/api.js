import { placeholderImage } from './data/placeholders.js'

// Where the Express server lives. For deployment, set VITE_API_URL in Client/.env
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// MongoDB gives "_id"; the rest of the app uses "id"
export function normalize(p) {
  return { ...p, id: p._id, image: p.image || placeholderImage(p.category) }
}
