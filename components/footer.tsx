import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-card mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">DZ Tribune</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted source for local news, entertainment, and community stories from Dzivarasekwa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/advertise" className="text-muted-foreground hover:text-accent transition-colors">
                  Advertise
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/news" className="text-muted-foreground hover:text-accent transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/category/entertainment"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  Entertainment
                </Link>
              </li>
              <li>
                <Link href="/category/sports" className="text-muted-foreground hover:text-accent transition-colors">
                  Sports
                </Link>
              </li>
              <li>
                <Link href="/category/editorial" className="text-muted-foreground hover:text-accent transition-colors">
                  Editorial
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <a href="mailto:news@dztribune.com" className="hover:text-accent transition-colors">
                news@dztribune.com
              </a>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              <p>WhatsApp: +263 77 123 4567</p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DZ Tribune. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
