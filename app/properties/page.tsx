import { Navbar } from "@/components/navbar"
import { PropertyCard } from "@/components/property-card"
import { properties } from "@/lib/property-data"

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">All Properties</h1>
          <p className="text-muted-foreground">Browse through our curated selection of premium properties</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </div>
  )
}
