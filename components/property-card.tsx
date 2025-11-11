import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MapPin, Building2, Home, Users, ArrowRight } from "lucide-react"

interface PropertyCardProps {
  id: string
  name: string
  type: "township" | "project" | "tower" | "unit"
  location: string
  price: string
  image: string
  bhk?: string
  area?: string
  status: string
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "township":
      return <Building2 className="h-4 w-4" />
    case "project":
      return <Home className="h-4 w-4" />
    case "tower":
      return <Building2 className="h-4 w-4" />
    case "unit":
      return <Users className="h-4 w-4" />
    default:
      return <Building2 className="h-4 w-4" />
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "township":
      return "bg-purple-500"
    case "project":
      return "bg-blue-500"
    case "tower":
      return "bg-orange-500"
    case "unit":
      return "bg-teal-500"
    default:
      return "bg-gray-500"
  }
}

export function PropertyCard({ id, name, type, location, price, image, bhk, area, status }: PropertyCardProps) {
  return (
    <Card className="group overflow-hidden hover-lift hover:shadow-xl transition-all duration-300 border-border/50">
      <Link href={`/${type}/${id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={image || "/placeholder.svg?height=400&width=600&query=luxury residential property"}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={`${getTypeColor(type)} text-white flex items-center gap-1.5 px-3 py-1 shadow-lg`}>
              {getTypeIcon(type)}
              <span className="font-semibold">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
            </Badge>
            <Badge className="bg-white/95 text-foreground font-semibold shadow-lg backdrop-blur-sm">{status}</Badge>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">{price}</p>
              {bhk && area && (
                <p className="text-sm text-muted-foreground mt-1">
                  {bhk} • {area}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
              <span>View</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Link>
    </Card>
  )
}
