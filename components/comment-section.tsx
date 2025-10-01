"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { formatDistanceToNow } from "date-fns"
import { MessageCircle, User } from "lucide-react"
import Image from "next/image"
import type { Comment } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface CommentSectionProps {
  articleId: string
  initialComments: Comment[]
}

export function CommentSection({ articleId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newComment.trim() || !user) return

    setIsSubmitting(true)

    try {
      const supabase = getSupabaseBrowserClient()

      const { error } = await supabase.from("comments").insert({
        article_id: articleId,
        user_id: user.id,
        content: newComment.trim(),
        status: "pending",
      })

      if (error) {
        console.error("[v0] Comment submission error:", error)
        alert("Failed to submit comment. Please try again.")
      } else {
        setNewComment("")
        setSuccessMessage("Your comment has been submitted and is pending approval!")
        setTimeout(() => setSuccessMessage(null), 5000)
      }
    } catch (error) {
      console.error("[v0] Comment submission error:", error)
      alert("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-12 pt-8 border-t">
      <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
        <MessageCircle className="h-6 w-6" />
        Comments ({comments.length})
      </h2>

      {/* Comment Form */}
      <Card className="p-6 mb-8">
        {user ? (
          <form onSubmit={handleSubmit}>
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm mb-4">
                {successMessage}
              </div>
            )}
            <Textarea
              placeholder="Share your thoughts..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="mb-4"
              rows={4}
            />
            <Button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="bg-accent hover:bg-accent/90"
            >
              {isSubmitting ? "Posting..." : "Post Comment"}
            </Button>
          </form>
        ) : (
          <div className="text-center py-4">
            <p className="text-muted-foreground mb-4">You need to be logged in to post comments.</p>
            <div className="flex items-center justify-center gap-2">
              <Button asChild variant="outline">
                <a href="/auth/login">Login</a>
              </Button>
              <Button asChild className="bg-accent hover:bg-accent/90">
                <a href="/auth/signup">Sign Up</a>
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <Card key={comment.id} className="p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  {comment.user?.avatar_url ? (
                    <Image
                      src={comment.user.avatar_url || "/placeholder.svg"}
                      alt={comment.user.full_name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-5 w-5" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{comment.user?.full_name || "Anonymous"}</span>
                    <span className="text-sm text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{comment.content}</p>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <p className="text-center text-muted-foreground py-8">
            No comments yet. Be the first to share your thoughts!
          </p>
        )}
      </div>
    </section>
  )
}
