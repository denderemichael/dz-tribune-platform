import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { User } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { UserIcon } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export const revalidate = 0

async function getUsers() {
  const supabase = await getSupabaseServerClient()

  const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching users:", error)
    return []
  }

  return data as User[]
}

export default async function UsersManagementPage() {
  const users = await getUsers()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold mb-2">Manage Users</h1>
        <p className="text-muted-foreground">{users.length} total users</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <Card key={user.id} className="p-6">
            <div className="flex items-start gap-4">
              {user.avatar_url ? (
                <Image
                  src={user.avatar_url || "/placeholder.svg"}
                  alt={user.full_name}
                  width={64}
                  height={64}
                  className="rounded-full"
                />
              ) : (
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <UserIcon className="h-8 w-8" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-1">{user.full_name}</h3>
                <p className="text-sm text-muted-foreground mb-2 truncate">{user.email}</p>
                <Badge variant={user.role === "admin" ? "default" : "secondary"} className="capitalize">
                  {user.role}
                </Badge>
                <p className="text-xs text-muted-foreground mt-2">
                  Joined {formatDistanceToNow(new Date(user.created_at), { addSuffix: true })}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
