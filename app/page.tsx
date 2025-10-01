import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { Article } from "@/lib/types"
import { ArticleCard } from "@/components/article-card"
import { BreakingNewsBanner } from "@/components/breaking-news-banner"
import { WeatherWidget } from "@/components/weather-widget"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const revalidate = 60 // Revalidate every 60 seconds

async function getArticles() {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name, avatar_url)
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(20)

  if (error) {
    console.error("[v0] Error fetching articles:", error)
    return []
  }

  return data as Article[]
}

export default async function HomePage() {
  const articles = await getArticles()

  const breakingNews = articles.find((article) => article.is_breaking)
  const featuredArticle = articles[0]
  const latestArticles = articles.slice(1, 7)

  // Group articles by category
  const newArticles = articles.filter((a) => a.category === "news").slice(0, 3)
  const sportsArticles = articles.filter((a) => a.category === "sports").slice(0, 3)
  const entertainmentArticles = articles.filter((a) => a.category === "entertainment").slice(0, 3)

  return (
    <>
      {breakingNews && <BreakingNewsBanner article={breakingNews} />}

      <div className="container mx-auto px-4 py-8">
        {/* Featured Article */}
        {featuredArticle && (
          <section className="mb-12">
            <ArticleCard article={featuredArticle} featured />
          </section>
        )}

        {/* Latest News Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-3xl font-bold">Latest News</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Category Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* News Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-bold">News</h2>
              <Link href="/category/news" className="text-sm text-accent hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {newArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`} className="group block">
                  <article className="border-b pb-4 last:border-0">
                    <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{article.excerpt}</p>
                  </article>
                </Link>
              ))}
            </div>
          </section>

          {/* Sports Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-bold">Sports</h2>
              <Link href="/category/sports" className="text-sm text-accent hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {sportsArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`} className="group block">
                  <article className="border-b pb-4 last:border-0">
                    <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{article.excerpt}</p>
                  </article>
                </Link>
              ))}
            </div>
          </section>

          {/* Entertainment Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-bold">Entertainment</h2>
              <Link
                href="/category/entertainment"
                className="text-sm text-accent hover:underline flex items-center gap-1"
              >
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-4 mb-6">
              {entertainmentArticles.map((article) => (
                <Link key={article.id} href={`/article/${article.slug}`} className="group block">
                  <article className="border-b pb-4 last:border-0">
                    <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{article.excerpt}</p>
                  </article>
                </Link>
              ))}
            </div>
            {/* Weather Widget */}
            <WeatherWidget />
          </section>
        </div>
      </div>
    </>
  )
}
