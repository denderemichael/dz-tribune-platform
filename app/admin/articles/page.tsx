import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { Article } from "@/lib/types"
import { ArticleList } from "@/components/admin/article-list"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export const revalidate = 0

async function getArticles() {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name, avatar_url)
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching articles:", error)
    return []
  }

  return data as Article[]
}

export default async function ArticlesManagementPage() {
  const articles = await getArticles()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl font-bold mb-2">Manage Articles</h1>
          <p className="text-muted-foreground">{articles.length} total articles</p>
        </div>
        <Link href="/admin/articles/new">
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="h-4 w-4 mr-2" />
            New Article
          </Button>
        </Link>
      </div>

      <ArticleList articles={articles} />
    </div>
  )
}
