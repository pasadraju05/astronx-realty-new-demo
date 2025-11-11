import { PropertyCard } from "@/components/property-card"
import type { Property } from "@/lib/property-data"

interface RelatedPropertiesProps {
  properties: Property[]
  title: string
}

export function RelatedProperties({ properties, title }: RelatedPropertiesProps) {
  if (properties.length === 0) return null

  return (
    <div className="py-12">
      <h2 className="text-2xl font-bold text-foreground mb-6">{title}</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </div>
  )
}
