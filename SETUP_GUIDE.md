# DZ Tribune - Complete Setup Guide

This guide will walk you through setting up the DZ Tribune news platform from scratch.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- Optional: OpenWeather API key for real weather data

## Step 1: Clone and Install

\`\`\`bash
# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

## Step 2: Supabase Setup

### 2.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name**: DZ Tribune
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
4. Click "Create new project" (wait 2-3 minutes)

### 2.2 Run Database Scripts

1. In Supabase dashboard, click **"SQL Editor"** in left sidebar
2. Click **"New Query"**
3. Copy contents of `scripts/01-create-tables.sql`
4. Paste and click **"Run"**
5. Create another new query
6. Copy contents of `scripts/02-seed-data.sql`
7. Paste and click **"Run"**

### 2.3 Configure Authentication

1. Click **"Authentication"** in left sidebar
2. Click **"Providers"**
3. Ensure **"Email"** provider is enabled
4. Under **"Email Templates"**, customize if desired
5. Under **"URL Configuration"**, add:
   - Site URL: `http://localhost:3000` (for development)
   - Redirect URLs: `http://localhost:3000/auth/callback`

### 2.4 Get API Keys

1. Click **"Project Settings"** (gear icon) in left sidebar
2. Click **"API"** in settings menu
3. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## Step 3: Environment Variables

Create a `.env.local` file in your project root:

\`\`\`env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000

# Weather API (Optional - uses mock data if not provided)
OPENWEATHER_API_KEY=your_openweather_api_key_here
\`\`\`

## Step 4: Create Admin User

### 4.1 Sign Up Through the App

1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/auth/signup`
3. Create an account with your email
4. Note the email you used

### 4.2 Promote to Admin

1. Go to Supabase dashboard
2. Click **"Authentication"** > **"Users"**
3. Find your user and copy the **User ID**
4. Go to **"SQL Editor"** > **"New Query"**
5. Run this query (replace with your user ID):

\`\`\`sql
UPDATE users 
SET role = 'admin' 
WHERE id = 'your-user-id-here';
\`\`\`

## Step 5: Test the Platform

### Test Authentication
- ✅ Sign up at `/auth/signup`
- ✅ Sign in at `/auth/login`
- ✅ Access admin dashboard at `/admin`

### Test Article Management
- ✅ Create new article at `/admin/articles/new`
- ✅ Publish article
- ✅ View on homepage

### Test Comments
- ✅ Post comment on article (requires login)
- ✅ Moderate comments in admin dashboard

### Test Weather Widget
- ✅ Check homepage sidebar for weather
- ✅ Verify it updates (cached for 30 minutes)

## Step 6: Deploy to Production

### 6.1 Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENWEATHER_API_KEY` (optional)
6. Click "Deploy"

### 6.2 Update Supabase URLs

1. After deployment, copy your Vercel URL
2. Go to Supabase dashboard
3. **Authentication** > **URL Configuration**
4. Add your production URLs:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/auth/callback`

## Optional: Weather API Setup

To enable real weather data:

1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Get your free API key
3. Add to `.env.local`:
   \`\`\`env
   OPENWEATHER_API_KEY=your_api_key_here
   \`\`\`

## Troubleshooting

### "Invalid API key" error
- Check that environment variables are set correctly
- Restart dev server after adding `.env.local`

### Authentication not working
- Verify Supabase URL configuration includes callback URL
- Check that user exists in both `auth.users` and `public.users` tables

### Comments not appearing
- Comments require approval by default
- Go to `/admin/comments` to approve pending comments

### Weather widget shows mock data
- This is normal if `OPENWEATHER_API_KEY` is not set
- Add API key to enable real weather data

## Support

For issues or questions:
- Check the README.md file
- Review Supabase documentation
- Open an issue on GitHub

## Next Steps

- Customize branding and colors
- Add more article categories
- Set up email notifications
- Configure social media sharing
- Add analytics tracking
