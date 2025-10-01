import { SignupForm } from "@/components/auth/signup-form"
import Link from "next/link"
import { Newspaper } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-accent">
              <Newspaper className="h-7 w-7 text-white" />
            </div>
          </Link>
          <h1 className="font-serif text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join the DZ Tribune community</p>
        </div>

        <SignupForm />

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-accent hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
