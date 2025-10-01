"use client"

import Link from "next/link"
import { Newspaper, Menu, LogOut, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"
import { useRouter } from "next/navigation"

const categories = [
  { name: "News", href: "/category/news" },
  { name: "Entertainment", href: "/category/entertainment" },
  { name: "Sports", href: "/category/sports" },
  { name: "Editorial", href: "/category/editorial" },
  { name: "Opinion", href: "/category/opinion" },
]

export function Header() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()

    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) {
        // Get user role
        supabase
          .from("users")
          .select("role")
          .eq("id", user.id)
          .single()
          .then(({ data }) => {
            setUserRole(data?.role || null)
          })
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        supabase
          .from("users")
          .select("role")
          .eq("id", session.user.id)
          .single()
          .then(({ data }) => {
            setUserRole(data?.role || null)
          })
      } else {
        setUserRole(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const canAccessAdmin = userRole && ["admin", "editor", "journalist"].includes(userRole)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top bar with branding */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent">
                <Newspaper className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-tight">DZ Tribune</h1>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Real News As It Happens</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <>
                  {canAccessAdmin && (
                    <Link href="/admin">
                      <Button size="sm" variant="outline">
                        Admin
                      </Button>
                    </Link>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <UserIcon className="h-4 w-4 mr-2" />
                        Account
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem disabled>
                        <div className="flex flex-col">
                          <span className="font-medium">{user.email}</span>
                          {userRole && <span className="text-xs text-muted-foreground capitalize">{userRole}</span>}
                        </div>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleSignOut}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button variant="ghost" size="sm">
                      Login
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button size="sm" className="bg-accent hover:bg-accent/90">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4 mt-8">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      className="text-lg font-medium hover:text-accent transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                  <div className="border-t pt-4 mt-4 flex flex-col gap-2">
                    {user ? (
                      <>
                        <div className="px-3 py-2 text-sm">
                          <p className="font-medium">{user.email}</p>
                          {userRole && <p className="text-xs text-muted-foreground capitalize">{userRole}</p>}
                        </div>
                        {canAccessAdmin && (
                          <Link href="/admin">
                            <Button variant="outline" className="w-full bg-transparent">
                              Admin
                            </Button>
                          </Link>
                        )}
                        <Button variant="ghost" className="w-full" onClick={handleSignOut}>
                          <LogOut className="h-4 w-4 mr-2" />
                          Sign Out
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link href="/auth/login">
                          <Button variant="ghost" className="w-full">
                            Login
                          </Button>
                        </Link>
                        <Link href="/auth/signup">
                          <Button className="w-full bg-accent hover:bg-accent/90">Sign Up</Button>
                        </Link>
                      </>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="hidden md:block">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-8 py-3">
            {categories.map((category) => (
              <li key={category.name}>
                <Link
                  href={category.href}
                  className="text-sm font-medium uppercase tracking-wide hover:text-accent transition-colors"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
