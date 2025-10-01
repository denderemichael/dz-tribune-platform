export interface User {
  id: string
  email: string
  full_name: string
  role: "reader" | "journalist" | "editor" | "admin"
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: string
  category: "news" | "entertainment" | "editorial" | "opinion" | "sports"
  author_id?: string
  author?: User
  featured_image?: string
  status: "draft" | "published" | "archived"
  is_breaking: boolean
  views: number
  published_at?: string
  created_at: string
  updated_at: string
}

export interface Comment {
  id: string
  article_id: string
  user_id: string
  user?: User
  content: string
  status: "pending" | "approved" | "rejected"
  created_at: string
  updated_at: string
}

export interface WeatherData {
  id: string
  location: string
  temperature: number
  condition: string
  humidity: number
  wind_speed: number
  cached_at: string
  expires_at: string
}
