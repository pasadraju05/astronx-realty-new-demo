import { Navbar } from "@/components/navbar"
import { PropertyCard } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { properties } from "@/lib/property-data"

export default function HomePage() {
  const featuredProperties = properties.slice(0, 6)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">
              Find Your Dream Home with Astronix Realty
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover premium properties across Mumbai with world-class amenities and strategic locations
            </p>
          </div>

          {/* Search Filters */}
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl">
            <div className="grid gap-4 md:grid-cols-4">
              <Input placeholder="Location" className="col-span-1" />
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="township">Township</SelectItem>
                  <SelectItem value="project">Project</SelectItem>
                  <SelectItem value="tower">Tower</SelectItem>
                  <SelectItem value="unit">Unit</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="BHK" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 BHK</SelectItem>
                  <SelectItem value="2">2 BHK</SelectItem>
                  <SelectItem value="3">3 BHK</SelectItem>
                  <SelectItem value="4">4 BHK</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-primary text-white hover:bg-primary/90">Search Properties</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Listing */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Properties</h2>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
