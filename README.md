# DZ Tribune - Digital News Platform

A modern digital news platform for Dzivarasekwa, built with Next.js and Supabase.

## Features

- 📰 Article management with categories (News, Entertainment, Sports, Editorial, Opinion)
- 🔥 Breaking news banner
- 💬 Comment system
- 🌤️ Weather widget with caching
- 👤 User authentication and role-based access
- 📱 Responsive design
- 🔍 SEO optimized

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Vercel

## Environment Variables

Create a `.env.local` file with the following variables:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000

# Weather API (Optional - uses mock data if not provided)
OPENWEATHER_API_KEY=your_openweather_api_key
\`\`\`

## Getting Started

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up Supabase** (see Supabase Setup section below)

3. **Run the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

## Supabase Setup

### 1. Create a Supabase Project
- Go to [supabase.com](https://supabase.com)
- Create a new project
- Save your database password

### 2. Run Database Scripts
- Go to SQL Editor in Supabase dashboard
- Run `scripts/01-create-tables.sql`
- Run `scripts/02-seed-data.sql`

### 3. Get API Keys
- Go to Project Settings > API
- Copy the Project URL and anon public key
- Add them to your `.env.local` file

### 4. Create Admin User
- Go to Authentication > Users
- Create a new user with email `admin@dztribune.com`
- Update the user role in the database

## Weather Widget

The weather widget uses OpenWeather API with intelligent caching:
- Caches weather data for 30 minutes
- Falls back to mock data if API key is not provided
- Automatically refreshes every 30 minutes

To enable real weather data:
1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Get your free API key
3. Add `OPENWEATHER_API_KEY` to your environment variables

## Project Structure

\`\`\`
├── app/
│   ├── api/weather/          # Weather API endpoint
│   ├── article/[slug]/       # Article pages
│   ├── category/[category]/  # Category pages
│   ├── admin/                # Admin dashboard (coming soon)
│   └── auth/                 # Authentication pages (coming soon)
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── header.tsx            # Site header
│   ├── footer.tsx            # Site footer
│   ├── article-card.tsx      # Article card component
│   ├── weather-widget.tsx    # Weather widget
│   └── ...
├── lib/
│   ├── supabase/             # Supabase client utilities
│   └── types.ts              # TypeScript types
└── scripts/
    ├── 01-create-tables.sql  # Database schema
    └── 02-seed-data.sql      # Seed data
\`\`\`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.
