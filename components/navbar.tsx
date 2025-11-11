"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-white">
              <path d="M3 21V9l9-7 9 7v12h-6v-7h-6v7H3z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-bold text-primary">
            <span className="text-primary">ASTRONIX REALTY</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary">
            Home
          </Link>
          <Link href="/properties" className="text-sm font-medium text-foreground hover:text-primary">
            Properties
          </Link>
          <Link href="#" className="text-sm font-medium text-foreground hover:text-primary">
            Rewards
          </Link>
          <Link href="#" className="text-sm font-medium text-foreground hover:text-primary">
            Blogs
          </Link>
          <Link href="#" className="text-sm font-medium text-foreground hover:text-primary">
            Contact Us
          </Link>
          <Link href="#" className="text-sm font-medium text-foreground hover:text-primary">
            About Us
          </Link>
          <Button variant="ghost" size="sm" className="text-primary">
            Login
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col gap-4 mt-8">
              <Link href="/" className="text-sm font-medium">
                Home
              </Link>
              <Link href="/properties" className="text-sm font-medium">
                Properties
              </Link>
              <Link href="#" className="text-sm font-medium">
                Rewards
              </Link>
              <Link href="#" className="text-sm font-medium">
                Blogs
              </Link>
              <Link href="#" className="text-sm font-medium">
                Contact Us
              </Link>
              <Link href="#" className="text-sm font-medium">
                About Us
              </Link>
              <Button variant="outline" className="w-full bg-transparent">
                Login
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
