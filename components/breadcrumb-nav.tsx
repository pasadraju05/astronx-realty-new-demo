import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { Property } from "@/lib/property-data"

interface BreadcrumbNavProps {
  hierarchy: Property[]
}

export function BreadcrumbNav({ hierarchy }: BreadcrumbNavProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
      <Link href="/" className="hover:text-primary">
        Home
      </Link>
      {hierarchy.map((item, index) => (
        <div key={item.id} className="flex items-center gap-2">
          <ChevronRight className="h-4 w-4" />
          {index === hierarchy.length - 1 ? (
            <span className="text-foreground font-medium">{item.name}</span>
          ) : (
            <Link href={`/${item.type}/${item.id}`} className="hover:text-primary">
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
