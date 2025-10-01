import { getSupabaseServerClient } from "@/lib/supabase/server"
import { FileText, MessageSquare, Users, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import type { Article, Comment } from "@/lib/types"

export const revalidate = 0 // No caching for admin

async function getAdminStats() {
  const supabase = await getSupabaseServerClient()

  // Get user session
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // For now, allow access without auth (will be protected once auth is set up)
  // if (!user) {
  //   redirect("/auth/login")
  // }

  // Get statistics
  const [articlesResult, commentsResult, usersResult] = await Promise.all([
    supabase.from("articles").select("*", { count: "exact" }),
    supabase.from("comments").select("*", { count: "exact" }),
    supabase.from("users").select("*", { count: "exact" }),
  ])

  const totalArticles = articlesResult.count || 0
  const totalComments = commentsResult.count || 0
  const totalUsers = usersResult.count || 0

  // Get recent articles
  const { data: recentArticles } = await supabase
    .from("articles")
    .select(`
      *,
      author:users(full_name)
    `)
    .order("created_at", { ascending: false })
    .limit(5)

  // Get pending comments
  const { data: pendingComments } = await supabase
    .from("comments")
    .select(`
      *,
      user:users(full_name),
      article:articles(title)
    `)
    .eq("status", "pending")
    .order("created_at", { ascending: false })
    .limit(5)

  // Calculate total views
  const totalViews = (articlesResult.data as Article[])?.reduce((sum, article) => sum + article.views, 0) || 0

  return {
    totalArticles,
    totalComments,
    totalUsers,
    totalViews,
    recentArticles: (recentArticles as Article[]) || [],
    pendingComments: (pendingComments as Comment[]) || [],
  }
}

export default async function AdminDashboard() {
  const stats = await getAdminStats()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your news platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Total Articles</h3>
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <p className="text-3xl font-bold">{stats.totalArticles}</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Total Comments</h3>
            <MessageSquare className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold">{stats.totalComments}</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Total Users</h3>
            <Users className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold">{stats.totalUsers}</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Total Views</h3>
            <TrendingUp className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold">{stats.totalViews.toLocaleString()}</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link href="/admin/articles">
          <Card className="p-6 hover:border-accent transition-colors cursor-pointer">
            <FileText className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-semibold text-lg mb-2">Manage Articles</h3>
            <p className="text-sm text-muted-foreground">Create, edit, and publish articles</p>
          </Card>
        </Link>

        <Link href="/admin/comments">
          <Card className="p-6 hover:border-accent transition-colors cursor-pointer">
            <MessageSquare className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Moderate Comments</h3>
            <p className="text-sm text-muted-foreground">Review and approve user comments</p>
          </Card>
        </Link>

        <Link href="/admin/users">
          <Card className="p-6 hover:border-accent transition-colors cursor-pointer">
            <Users className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-lg mb-2">Manage Users</h3>
            <p className="text-sm text-muted-foreground">View and manage user accounts</p>
          </Card>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <Card className="p-6">
          <h2 className="font-serif text-2xl font-bold mb-4">Recent Articles</h2>
          <div className="space-y-4">
            {stats.recentArticles.length > 0 ? (
              stats.recentArticles.map((article) => (
                <div key={article.id} className="flex items-start justify-between border-b pb-3 last:border-0">
                  <div className="flex-1">
                    <Link href={`/article/${article.slug}`} className="font-medium hover:text-accent line-clamp-1">
                      {article.title}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">
                      {article.author?.full_name} • {article.status} • {article.views} views
                    </p>
                  </div>
                  <Link href={`/admin/articles/${article.id}`} className="text-sm text-accent hover:underline ml-4">
                    Edit
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">No articles yet</p>
            )}
          </div>
          <Link href="/admin/articles" className="block text-center text-sm text-accent hover:underline mt-4">
            View all articles
          </Link>
        </Card>

        {/* Pending Comments */}
        <Card className="p-6">
          <h2 className="font-serif text-2xl font-bold mb-4">
            Pending Comments
            {stats.pendingComments.length > 0 && (
              <span className="ml-2 text-sm bg-accent text-white px-2 py-1 rounded-full">
                {stats.pendingComments.length}
              </span>
            )}
          </h2>
          <div className="space-y-4">
            {stats.pendingComments.length > 0 ? (
              stats.pendingComments.map((comment) => (
                <div key={comment.id} className="border-b pb-3 last:border-0">
                  <p className="text-sm mb-2 line-clamp-2">{comment.content}</p>
                  <p className="text-xs text-muted-foreground">
                    {comment.user?.full_name} on {comment.article?.title}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">No pending comments</p>
            )}
          </div>
          <Link href="/admin/comments" className="block text-center text-sm text-accent hover:underline mt-4">
            View all comments
          </Link>
        </Card>
      </div>
    </div>
  )
}
