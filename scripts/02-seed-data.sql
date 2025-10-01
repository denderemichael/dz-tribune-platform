-- Seed data for DZ Tribune
-- This script populates the database with initial content

-- Insert sample users (passwords will be set through Supabase Auth)
INSERT INTO users (id, email, full_name, role) VALUES
  ('00000000-0000-0000-0000-000000000001', 'admin@dztribune.com', 'Admin User', 'admin'),
  ('00000000-0000-0000-0000-000000000002', 'editor@dztribune.com', 'Chief Editor', 'editor'),
  ('00000000-0000-0000-0000-000000000003', 'journalist@dztribune.com', 'John Moyo', 'journalist')
ON CONFLICT (email) DO NOTHING;

-- Insert sample articles
INSERT INTO articles (title, slug, excerpt, content, category, author_id, featured_image, status, is_breaking, published_at) VALUES
  (
    'Dzivarasekwa Community Center Opens New Youth Program',
    'dzivarasekwa-community-center-youth-program',
    'Local community center launches innovative program aimed at empowering youth through skills development and mentorship.',
    'The Dzivarasekwa Community Center has officially launched a new youth empowerment program that aims to provide skills training and mentorship opportunities for young people in the area. The program, which kicked off this week, will focus on digital literacy, entrepreneurship, and leadership development.

Community leaders gathered at the center to celebrate the launch, with local councilor praising the initiative as a crucial step toward addressing youth unemployment in the area. "This program represents hope for our young people," said the councilor during the opening ceremony.

The program will run throughout the year, offering free workshops and training sessions to participants aged 16-25. Registration is now open at the community center.',
    'news',
    '00000000-0000-0000-0000-000000000003',
    '/placeholder.svg?height=400&width=800',
    'published',
    true,
    NOW() - INTERVAL '2 hours'
  ),
  (
    'Local Football Team Advances to Regional Finals',
    'local-football-team-regional-finals',
    'Dzivarasekwa United FC secures spot in regional championship after thrilling victory.',
    'Dzivarasekwa United FC has secured their place in the regional finals after a dramatic 2-1 victory over rivals Mbare Strikers last Saturday. The match, played at the local stadium, saw hundreds of supporters turn out to cheer on their team.

The winning goal came in the 89th minute from striker Tendai Ncube, sending the crowd into wild celebrations. Coach Simba Mutasa praised his team''s determination and fighting spirit.

The regional finals will take place next month, with the team now preparing intensively for what promises to be their biggest challenge yet. Local businesses have pledged support to help fund the team''s preparations.',
    'sports',
    '00000000-0000-0000-0000-000000000003',
    '/placeholder.svg?height=400&width=800',
    'published',
    false,
    NOW() - INTERVAL '1 day'
  ),
  (
    'New Market Brings Fresh Opportunities for Local Vendors',
    'new-market-fresh-opportunities-vendors',
    'Newly renovated marketplace provides improved facilities for traders and shoppers alike.',
    'The recently renovated Dzivarasekwa Market has opened its doors, offering improved facilities and more space for local vendors. The market, which underwent a six-month renovation, now features better sanitation, covered stalls, and improved security.

Vendors have welcomed the changes, noting that the new facilities will help them serve customers better and protect their goods from the elements. "This is a game-changer for our businesses," said Mary Chikwanha, who has been selling vegetables at the market for over 15 years.

The market renovation is part of a broader initiative to improve infrastructure in the area. City officials have indicated that similar projects are planned for other community facilities.',
    'news',
    '00000000-0000-0000-0000-000000000003',
    '/placeholder.svg?height=400&width=800',
    'published',
    false,
    NOW() - INTERVAL '3 days'
  ),
  (
    'Rising Star: Local Artist Makes Waves in Music Scene',
    'rising-star-local-artist-music-scene',
    'Dzivarasekwa-born musician gains national recognition with debut album.',
    'Twenty-three-year-old musician Tafadzwa "Taffy" Moyo is making headlines with his debut album "Roots and Wings," which has been climbing the national charts since its release last month.

Born and raised in Dzivarasekwa, Taffy credits his community for inspiring his music. "Every song tells a story from our neighborhood," he explained in a recent interview. "I want people to see the beauty and resilience of where I come from."

The album blends traditional Zimbabwean sounds with contemporary hip-hop and has received praise from music critics nationwide. Taffy is scheduled to perform at several venues across the country in the coming months, with a special homecoming concert planned for Dzivarasekwa.',
    'entertainment',
    '00000000-0000-0000-0000-000000000003',
    '/placeholder.svg?height=400&width=800',
    'published',
    false,
    NOW() - INTERVAL '5 days'
  ),
  (
    'Editorial: Investing in Our Community''s Future',
    'editorial-investing-community-future',
    'Why local infrastructure development matters for Dzivarasekwa''s growth.',
    'As we witness the positive changes happening in our community—from the new youth program to the renovated market—it''s clear that investment in local infrastructure and programs pays dividends.

However, we must not become complacent. While these developments are encouraging, there is still much work to be done. Our schools need better resources, our roads require maintenance, and our healthcare facilities need upgrading.

The question we must ask ourselves is: How can we, as a community, contribute to these improvements? It''s not solely the responsibility of government or external organizations. Each of us has a role to play, whether through volunteering, supporting local businesses, or simply being engaged citizens.

The future of Dzivarasekwa depends on our collective action today. Let''s build on this momentum and work together to create lasting positive change for generations to come.',
    'editorial',
    '00000000-0000-0000-0000-000000000002',
    '/placeholder.svg?height=400&width=800',
    'published',
    false,
    NOW() - INTERVAL '7 days'
  )
ON CONFLICT (slug) DO NOTHING;

-- Insert sample comments
INSERT INTO comments (article_id, user_id, content, status) 
SELECT 
  a.id,
  '00000000-0000-0000-0000-000000000001',
  'Great initiative! Our youth need more programs like this.',
  'approved'
FROM articles a 
WHERE a.slug = 'dzivarasekwa-community-center-youth-program'
ON CONFLICT DO NOTHING;
