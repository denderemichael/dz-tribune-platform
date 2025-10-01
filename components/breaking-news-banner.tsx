"use client"

import { useState } from "react"
import Link from "next/link"
import { AlertCircle, X } from "lucide-react"
import type { Article } from "@/lib/types"

interface BreakingNewsBannerProps {
  article: Article
}

export function BreakingNewsBanner({ article }: BreakingNewsBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-accent text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <AlertCircle className="h-5 w-5 animate-pulse" />
            <span className="font-bold uppercase text-sm tracking-wide">Breaking News</span>
          </div>
          <Link href={`/article/${article.slug}`} className="flex-1 hover:underline">
            <p className="text-sm md:text-base font-medium line-clamp-1">{article.title}</p>
          </Link>
          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 hover:bg-white/20 rounded p-1 transition-colors"
            aria-label="Close banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
