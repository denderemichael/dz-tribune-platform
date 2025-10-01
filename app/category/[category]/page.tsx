import { notFound } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { Article } from "@/lib/types"
import { ArticleCard } from "@/components/article-card"
import Link from "next/link"

export const revalidate = 60

const validCategories = ["news", "entertainment", "editorial", "opinion", "sports"] as const
type Category = (typeof validCategories)[number]

async function getCategoryArticles(category: Category) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name, avatar_url)
    `)
    .eq("category", category)
    .eq("status", "published")
    .order("published_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching category articles:", error)
    return []
  }

  return data as Article[]
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params

  if (!validCategories.includes(category as Category)) {
    return {
      title: "Category Not Found",
    }
  }

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  return {
    title: `${categoryName} - DZ Tribune`,
    description: `Latest ${category} articles from DZ Tribune`,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params

  if (!validCategories.includes(category as Category)) {
    notFound()
  }

  const articles = await getCategoryArticles(category as Category)
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link href="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-foreground capitalize">{categoryName}</span>
      </nav>

      {/* Category Header */}
      <header className="mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{categoryName}</h1>
        <p className="text-lg text-muted-foreground">
          Latest {category} articles from DZ Tribune - {articles.length} article{articles.length !== 1 ? "s" : ""}
        </p>
      </header>

      {/* Articles Grid */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground mb-4">No articles found in this category yet.</p>
          <Link href="/" className="text-accent hover:underline">
            Return to homepage
          </Link>
        </div>
      )}
    </div>
  )
}
