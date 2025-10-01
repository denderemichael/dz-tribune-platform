import { ArticlePageClient } from "./client"
import type { Article, Comment } from "@/lib/types"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { formatDistanceToNow, format } from "date-fns"
import { notFound } from "next/navigation"

export const revalidate = 60

async function getArticle(slug: string) {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name, avatar_url)
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (error || !data) {
    return null
  }

  // Increment view count
  await supabase
    .from("articles")
    .update({ views: data.views + 1 })
    .eq("id", data.id)

  return data as Article
}

async function getRelatedArticles(category: string, currentId: string) {
  const supabase = await getSupabaseServerClient()

  const { data } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name, avatar_url)
    `)
    .eq("category", category)
    .eq("status", "published")
    .neq("id", currentId)
    .order("published_at", { ascending: false })
    .limit(3)

  return (data as Article[]) || []
}

async function getComments(articleId: string) {
  const supabase = await getSupabaseServerClient()

  const { data } = await supabase
    .from("comments")
    .select(`
      *,
      user:users(full_name, avatar_url)
    `)
    .eq("article_id", articleId)
    .eq("status", "approved")
    .order("created_at", { ascending: false })

  return (data as Comment[]) || []
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    return {
      title: "Article Not Found",
    }
  }

  return {
    title: `${article.title} - DZ Tribune`,
    description: article.excerpt || article.title,
    openGraph: {
      title: article.title,
      description: article.excerpt || article.title,
      images: article.featured_image ? [article.featured_image] : [],
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = await getRelatedArticles(article.category, article.id)
  const comments = await getComments(article.id)

  const publishedDate = article.published_at ? new Date(article.published_at) : new Date()
  const timeAgo = formatDistanceToNow(publishedDate, { addSuffix: true })
  const formattedDate = format(publishedDate, "MMMM d, yyyy")

  const shareUrl = typeof window !== "undefined" ? window.location.href : ""

  return (
    <ArticlePageClient
      article={article}
      relatedArticles={relatedArticles}
      comments={comments}
      timeAgo={timeAgo}
      formattedDate={formattedDate}
      shareUrl={shareUrl}
    />
  )
}
