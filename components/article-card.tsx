import Link from "next/link"
import Image from "next/image"
import { Clock } from "lucide-react"
import type { Article } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"

interface ArticleCardProps {
  article: Article
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const publishedDate = article.published_at
    ? formatDistanceToNow(new Date(article.published_at), { addSuffix: true })
    : "Recently"

  if (featured) {
    return (
      <Link href={`/article/${article.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-lg">
          <div className="aspect-[16/9] relative">
            <Image
              src={article.featured_image || "/placeholder.svg?height=600&width=1200"}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {article.is_breaking && (
              <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 text-xs font-bold uppercase tracking-wide">
                Breaking News
              </div>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <div className="flex items-center gap-2 text-xs text-white/80 mb-2">
              <span className="uppercase tracking-wide font-semibold">{article.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {publishedDate}
              </span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2 text-balance">{article.title}</h2>
            {article.excerpt && <p className="text-white/90 text-sm line-clamp-2">{article.excerpt}</p>}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <article className="flex flex-col h-full">
        <div className="relative overflow-hidden rounded-lg mb-3">
          <div className="aspect-[16/9] relative">
            <Image
              src={article.featured_image || "/placeholder.svg?height=400&width=600"}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {article.is_breaking && (
              <div className="absolute top-2 left-2 bg-accent text-white px-2 py-1 text-xs font-bold uppercase tracking-wide">
                Breaking
              </div>
            )}
          </div>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="uppercase tracking-wide font-semibold text-accent">{article.category}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {publishedDate}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold mb-2 group-hover:text-accent transition-colors line-clamp-2 text-balance">
            {article.title}
          </h3>
          {article.excerpt && (
            <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{article.excerpt}</p>
          )}
        </div>
      </article>
    </Link>
  )
}
