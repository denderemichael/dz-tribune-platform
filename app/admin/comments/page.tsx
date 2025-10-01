import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { Comment } from "@/lib/types"
import { CommentModeration } from "@/components/admin/comment-moderation"

export const revalidate = 0

async function getComments() {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase
    .from("comments")
    .select(`
      *,
      user:users(full_name, avatar_url),
      article:articles(title, slug)
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching comments:", error)
    return []
  }

  return data as Comment[]
}

export default async function CommentsManagementPage() {
  const comments = await getComments()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold mb-2">Moderate Comments</h1>
        <p className="text-muted-foreground">{comments.length} total comments</p>
      </div>

      <CommentModeration comments={comments} />
    </div>
  )
}
