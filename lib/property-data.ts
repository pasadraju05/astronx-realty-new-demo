export type PropertyType = "township" | "project" | "tower" | "unit"

export interface Property {
  id: string
  name: string
  type: PropertyType
  location: string
  price: string
  image: string
  bhk?: string
  area?: string
  status: string
  parentId?: string // For hierarchy: project belongs to township, tower to project, unit to tower
  description?: string
  amenities?: string[]
  constructionProgress?: number
  expectedCompletion?: string
  totalFloors?: number
  reraNumber?: string
  developer?: string
  nearby?: string[]
  highlights?: {
    title: string
    description: string
  }[]
  legalDocuments?: {
    title: string
    status: string
  }[]
  priceRange?: string
  launchYear?: string
  totalArea?: string
  connectivity?: string[]
  constructionQuality?: string
  investmentHighlights?: string[]
  towerFacilities?: string[]
  floorLevel?: string
  facing?: string
  unitFeatures?: string[]
  premiumFittings?: string[]
  safetyFeatures?: string[]
  paymentPlan?: {
    stage: string
    percentage: string
    amount: string
  }[]
  additionalCosts?: {
    item: string
    cost: string
  }[]
}

export const properties: Property[] = [
  // Townships
  {
    id: "green-valley-township",
    name: "Green Valley Township - Premium Residences",
    type: "township",
    location: "Kalyan, Mumbai",
    price: "Starting from ₹55,00,000",
    image: "/green-residential-township-with-modern-buildings.jpg",
    bhk: "2-4 BHK",
    area: "750-2000 sq.ft",
    status: "Under Construction",
    description:
      "Green Valley is a sprawling township spread across 25 acres with world-class amenities and green spaces. Features multiple residential towers, commercial spaces, and recreational facilities.",
    amenities: [
      "Swimming Pool",
      "Clubhouse",
      "Shopping Complex",
      "School",
      "Hospital",
      "Sports Complex",
      "Parks & Gardens",
    ],
    constructionProgress: 45,
    expectedCompletion: "December 2026",
    developer: "Green Valley Developers",
  },
  {
    id: "metro-connect-township",
    name: "Metro Connect Township",
    type: "township",
    location: "Ghatkopar, Mumbai",
    price: "Starting from ₹95,00,000",
    image: "/metro-station-near-modern-township.jpg",
    bhk: "2-3 BHK",
    area: "850-1500 sq.ft",
    status: "New Launch",
    description: "Strategically located near metro station with excellent connectivity to entire Mumbai.",
    constructionProgress: 20,
    expectedCompletion: "June 2027",
    developer: "Metro Connect Builders",
  },

  // Projects within townships
  {
    id: "arista-skyline",
    name: "Arista Skyline - Premium Residential Project",
    type: "project",
    parentId: "green-valley-township",
    location: "Dombivli East, Mumbai",
    price: "₹70,00,000",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181640-U3ut1uPpaFn1iYvS1ftOzfFZOBS4mm.png",
    bhk: "2 BHK",
    area: "586 sq.ft",
    status: "Under Construction",
    description:
      "Arista Skyline is a premium residential project offering 1 BHK & 2 BHK flats with 41+ world-class amenities and Mivan construction quality. Strategically located near Dombivli Station, D-Mart, and Mahavir Hospital.",
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Children's Play Area",
      "Clubhouse",
      "24x7 Security",
      "Power Backup",
      "Landscaped Gardens",
      "Indoor Games",
      "Parking",
      "CCTV Surveillance",
    ],
    constructionProgress: 30,
    expectedCompletion: "December 2028",
    totalFloors: 27,
    reraNumber: "P51700012345",
    developer: "Arista Group",
  },
  {
    id: "paradise-heights",
    name: "Paradise Heights - Affordable Housing",
    type: "project",
    location: "Virar, Mumbai",
    price: "₹35,00,000",
    image: "/affordable-residential-apartments-building.jpg",
    bhk: "1 BHK",
    area: "450 sq.ft",
    status: "Under Construction",
    description: "Affordable housing project with modern amenities at budget-friendly prices.",
    constructionProgress: 60,
    expectedCompletion: "March 2026",
    totalFloors: 15,
    developer: "Paradise Developers",
  },

  // Towers within projects
  {
    id: "tower-a",
    name: "Tower A - Arista Skyline",
    type: "tower",
    parentId: "arista-skyline",
    location: "Dombivli East, Mumbai",
    price: "₹65,00,000 - ₹90,00,000",
    image: "/modern-residential-tower-building.jpg",
    bhk: "2-3 BHK",
    area: "586-950 sq.ft",
    status: "Under Construction",
    description: "Premium tower with 27 floors offering stunning views and modern amenities.",
    totalFloors: 27,
    constructionProgress: 30,
  },
  {
    id: "tower-b",
    name: "Tower B - Arista Skyline",
    type: "tower",
    parentId: "arista-skyline",
    location: "Dombivli East, Mumbai",
    price: "₹55,00,000 - ₹75,00,000",
    image: "/residential-tower-under-construction.jpg",
    bhk: "1-2 BHK",
    area: "450-650 sq.ft",
    status: "Under Construction",
    description: "Affordable tower with excellent connectivity and modern lifestyle.",
    totalFloors: 25,
    constructionProgress: 25,
  },

  // Units within towers
  {
    id: "tower-a-unit-501",
    name: "Tower A - Unit 501, 2 BHK Premium",
    type: "unit",
    parentId: "tower-a",
    location: "Dombivli East, Mumbai",
    price: "₹70,00,000",
    image: "/luxury-apartment-living-room.png",
    bhk: "2 BHK",
    area: "586 sq.ft",
    status: "Available",
    description: "Spacious 2 BHK unit on 5th floor with excellent ventilation and natural lighting.",
  },
  {
    id: "tower-a-unit-1205",
    name: "Tower A - Unit 1205, 3 BHK Luxury",
    type: "unit",
    parentId: "tower-a",
    location: "Dombivli East, Mumbai",
    price: "₹90,00,000",
    image: "/luxury-3bhk-apartment-interior.jpg",
    bhk: "3 BHK",
    area: "950 sq.ft",
    status: "Available",
    description: "Premium 3 BHK unit on 12th floor with panoramic views.",
  },
  {
    id: "tower-b-unit-301",
    name: "Tower B - Unit 301, 1 BHK Compact",
    type: "unit",
    parentId: "tower-b",
    location: "Dombivli East, Mumbai",
    price: "₹55,00,000",
    image: "/compact-1bhk-apartment-interior.jpg",
    bhk: "1 BHK",
    area: "450 sq.ft",
    status: "Available",
    description: "Well-designed 1 BHK unit perfect for small families.",
  },
]

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getChildProperties(parentId: string): Property[] {
  return properties.filter((p) => p.parentId === parentId)
}

export function getPropertiesByType(type: PropertyType): Property[] {
  return properties.filter((p) => p.type === type)
}

export function getParentProperty(property: Property): Property | undefined {
  if (!property.parentId) return undefined
  return getPropertyById(property.parentId)
}

// Get breadcrumb hierarchy for a property
export function getPropertyHierarchy(propertyId: string): Property[] {
  const hierarchy: Property[] = []
  let current = getPropertyById(propertyId)

  while (current) {
    hierarchy.unshift(current)
    current = current.parentId ? getPropertyById(current.parentId) : undefined
  }

  return hierarchy
}
