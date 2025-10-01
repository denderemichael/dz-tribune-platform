"use client"
import Image from "next/image"
import Link from "next/link"
import type { Article, Comment } from "@/lib/types"
import { Clock, User, Eye, Share2, Facebook, Twitter, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArticleCard } from "@/components/article-card"
import { CommentSection } from "@/components/comment-section"

interface ArticlePageClientProps {
  article: Article
  relatedArticles: Article[]
  comments: Comment[]
  timeAgo: string
  formattedDate: string
  shareUrl: string
}

export function ArticlePageClient({
  article,
  relatedArticles,
  comments,
  timeAgo,
  formattedDate,
  shareUrl,
}: ArticlePageClientProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href={`/category/${article.category}`} className="hover:text-accent transition-colors capitalize">
            {article.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          {article.is_breaking && (
            <div className="inline-block bg-accent text-white px-3 py-1 text-xs font-bold uppercase tracking-wide mb-4">
              Breaking News
            </div>
          )}

          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">{article.title}</h1>

          {article.excerpt && <p className="text-xl text-muted-foreground mb-6 text-pretty">{article.excerpt}</p>}

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              {article.author?.avatar_url ? (
                <Image
                  src={article.author.avatar_url || "/placeholder.svg"}
                  alt={article.author.full_name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
              )}
              <span className="font-medium text-foreground">{article.author?.full_name || "DZ Tribune"}</span>
            </div>

            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <time dateTime={new Date(article.published_at).toISOString()} title={formattedDate}>
                {timeAgo}
              </time>
            </div>

            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{article.views} views</span>
            </div>

            <Link
              href={`/category/${article.category}`}
              className="uppercase tracking-wide font-semibold text-accent hover:underline"
            >
              {article.category}
            </Link>
          </div>
        </header>

        {/* Featured Image */}
        {article.featured_image && (
          <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-8">
            <Image
              src={article.featured_image || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Share Buttons */}
        <div className="flex items-center gap-2 mb-8 pb-8 border-b">
          <span className="text-sm font-medium flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Share:
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.open(
                  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
                  "_blank",
                )
              }
            }}
          >
            <Facebook className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.open(
                  `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}`,
                  "_blank",
                )
              }
            }}
          >
            <Twitter className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.open(
                  `https://wa.me/?text=${encodeURIComponent(article.title + " " + window.location.href)}`,
                  "_blank",
                )
              }
            }}
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none mb-12">
          <div className="whitespace-pre-wrap leading-relaxed">{article.content}</div>
        </article>

        {/* Comments Section */}
        <CommentSection articleId={article.id} initialComments={comments} />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-8 border-t">
            <h2 className="font-serif text-3xl font-bold mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
