import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion } from "lucide-react"

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <FileQuestion className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
        <h1 className="font-serif text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Sorry, we couldn't find the page you're looking for. It may have been moved or deleted.
        </p>
        <Link href="/">
          <Button size="lg" className="bg-accent hover:bg-accent/90">
            Return to Homepage
          </Button>
        </Link>
      </div>
    </div>
  )
}
