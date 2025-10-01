"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Comment } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check, X, User } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface CommentModerationProps {
  comments: Comment[]
}

export function CommentModeration({ comments }: CommentModerationProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredComments = comments.filter((comment) => {
    return statusFilter === "all" || comment.status === statusFilter
  })

  const handleApprove = async (id: string) => {
    // TODO: Implement approve functionality
    alert("Approve functionality will be available once authentication is set up!")
  }

  const handleReject = async (id: string) => {
    // TODO: Implement reject functionality
    alert("Reject functionality will be available once authentication is set up!")
  }

  return (
    <div>
      {/* Filter */}
      <Card className="p-4 mb-6">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="max-w-xs">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Comments</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {/* Comments List */}
      <div className="space-y-4">
        {filteredComments.length > 0 ? (
          filteredComments.map((comment) => (
            <Card key={comment.id} className="p-6">
              <div className="flex gap-4">
                {/* User Avatar */}
                <div className="flex-shrink-0">
                  {comment.user?.avatar_url ? (
                    <Image
                      src={comment.user.avatar_url || "/placeholder.svg"}
                      alt={comment.user.full_name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-6 w-6" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <p className="font-semibold">{comment.user?.full_name || "Anonymous"}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                      </p>
                    </div>
                    <Badge
                      variant={
                        comment.status === "approved"
                          ? "default"
                          : comment.status === "rejected"
                            ? "destructive"
                            : "secondary"
                      }
                      className="capitalize"
                    >
                      {comment.status}
                    </Badge>
                  </div>

                  <p className="text-sm mb-3 leading-relaxed">{comment.content}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span>On article:</span>
                    <Link href={`/article/${comment.article?.slug}`} className="text-accent hover:underline">
                      {comment.article?.title}
                    </Link>
                  </div>

                  {/* Actions */}
                  {comment.status === "pending" && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleApprove(comment.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(comment.id)}
                        className="text-red-600"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No comments found matching your filter.</p>
          </Card>
        )}
      </div>
    </div>
  )
}
