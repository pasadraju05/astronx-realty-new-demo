import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, Maximize, MapPin, Bed } from "lucide-react"
import { getPropertyById, getChildProperties, getPropertyHierarchy, getParentProperty } from "@/lib/property-data"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { ImageCarousel } from "@/components/image-carousel"

export default function TowerDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)

  if (!property || property.type !== "tower") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold">Tower not found</h1>
        </div>
      </div>
    )
  }

  const hierarchy = getPropertyHierarchy(params.id)
  const units = getChildProperties(params.id)
  const parentProject = getParentProperty(property)

  const propertyImages = [
    property.image || "/placeholder.svg",
    "/affordable-residential-apartments-building.jpg",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181640-U3ut1uPpaFn1iYvS1ftOzfFZOBS4mm.png",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        <BreadcrumbNav hierarchy={hierarchy} />

        <div className="grid gap-6 lg:grid-cols-[58%_42%] mb-8">
          {/* Image Section */}
          <div className="relative h-[480px] overflow-hidden rounded-2xl shadow-2xl">
            <ImageCarousel images={propertyImages} alt={property.name} />
            <div className="absolute top-4 left-4 flex gap-2 z-10">
              <Badge className="bg-orange-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                {property.status}
              </Badge>
              <Badge className="bg-green-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                Legally Verified
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="bg-gradient-to-br from-white to-orange-50/30 rounded-2xl p-6 shadow-lg border border-orange-100">
              <h1 className="text-3xl font-bold text-foreground mb-2 text-balance leading-tight">{property.name}</h1>
              <p className="text-sm text-muted-foreground mb-4 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-orange-600" />
                {parentProject?.location || property.location || "Premium Location"}
              </p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
                  {property.price}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {property.totalFloors && (
                  <div className="bg-white p-4 rounded-xl border border-orange-100 hover:border-orange-500 hover:shadow-md transition-all">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Total Floors</p>
                      <p className="text-lg font-bold text-foreground">{property.totalFloors}</p>
                    </div>
                  </div>
                )}
                <div className="bg-white p-4 rounded-xl border border-orange-100 hover:border-orange-500 hover:shadow-md transition-all">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Units Available</p>
                    <p className="text-lg font-bold text-foreground">{units.length}</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-orange-100 hover:border-orange-500 hover:shadow-md transition-all col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-orange-50 rounded-lg">
                      <Maximize className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Area Range</p>
                      <p className="text-lg font-bold text-foreground">{property.area}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-4 rounded-xl mb-5 shadow-md">
                <h3 className="text-sm font-bold text-white mb-1.5">Premium Tower Features!</h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  {property.description || "Premium tower with modern amenities and excellent connectivity."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white hover:from-orange-700 hover:to-orange-800 h-11 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
                  Schedule a Visit
                </Button>
                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 justify-center h-11 text-sm font-semibold border-2 border-green-500 text-green-700 hover:bg-green-50 transition-all bg-transparent"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="mb-6">
          <TabsList className="w-full grid grid-cols-4 mb-4">
            <TabsTrigger value="overview" className="text-sm">
              Overview
            </TabsTrigger>
            <TabsTrigger value="features" className="text-sm">
              Features
            </TabsTrigger>
            <TabsTrigger value="legal" className="text-sm">
              Legal Details
            </TabsTrigger>
            <TabsTrigger value="units" className="text-sm">
              Unit Listings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="p-6 mb-6 border-primary/20 shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-3">Welcome to {property.name.split("-")[0]}</h2>
              <p className="text-base text-foreground/80 leading-relaxed mb-4">
                {property.description ||
                  "Premium tower offering luxury living with panoramic views. Each floor is designed for privacy with advanced security systems and smart home integration."}
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Tower Name</p>
                  <p className="text-base font-bold text-foreground">{property.name.split("-")[1] || "Tower A"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Total Floors</p>
                  <p className="text-base font-bold text-foreground">{property.totalFloors || "27 Floors"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Units per Floor</p>
                  <p className="text-base font-bold text-foreground">4 Units</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Price Range</p>
                  <p className="text-base font-bold text-primary">{property.price}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Available Units</p>
                  <p className="text-base font-bold text-foreground">{units.length} Units</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Construction Update</p>
                  <p className="text-base font-bold text-foreground">{property.constructionProgress}% Complete</p>
                </div>
              </div>

              {/* Location within Project */}
              {parentProject && (
                <div className="mt-6 bg-gradient-to-r from-orange-50 to-amber-50 p-5 rounded-xl border border-orange-200">
                  <h4 className="font-bold text-base mb-2 text-orange-800">Location within Project</h4>
                  <p className="text-sm text-orange-700">
                    This tower is part of {parentProject.name}, located at {parentProject.location}. Enjoy excellent
                    views and proximity to all project amenities.
                  </p>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <Card className="p-6">
              {/* Construction Status */}
              {property.constructionProgress && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-primary">Construction Update</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Current Progress</span>
                        <span className="text-2xl font-bold text-primary">{property.constructionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-orange-500 to-orange-600 h-3 rounded-full transition-all"
                          style={{ width: `${property.constructionProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tower Facilities */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4 text-primary">Tower Facilities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "High-Speed Elevators (3 Lifts)",
                    "Fire Safety Systems",
                    "Emergency Exit Staircase",
                    "Covered Car Parking",
                    "100% Power Backup",
                    "Garbage Chute on Every Floor",
                    "Sky Lounge on Top Floor",
                    "Terrace Garden",
                    "Rain Water Harvesting",
                    "Earthquake Resistant Structure",
                  ].map((facility, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-3 bg-white rounded-lg border hover:border-orange-500 hover:shadow-md transition-all"
                    >
                      <span className="text-orange-600 font-bold">✓</span>
                      <span className="text-sm font-medium">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Smart Home Features */}
              <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 p-5 rounded-xl border border-purple-200">
                <h4 className="font-bold text-lg mb-3 text-purple-800">Smart Home Features & Privacy</h4>
                <ul className="space-y-2 text-sm text-purple-700">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">★</span>
                    <span>Home automation ready with app-based controls</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">★</span>
                    <span>Video door phone with intercom facility</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">★</span>
                    <span>Only 4 units per floor ensuring maximum privacy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">★</span>
                    <span>Biometric access control for added security</span>
                  </li>
                </ul>
              </div>

              {/* Views & Floor Highlights */}
              <div className="bg-gradient-to-r from-green-50 to-teal-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-bold text-lg mb-3 text-green-800">Views & Floor Highlights</h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Panoramic city views from higher floors (15th floor onwards)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Garden & pool views from lower floors (1st to 7th)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Natural cross ventilation in all units</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Premium corner units with additional balconies</span>
                  </li>
                </ul>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="legal">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-primary">Tower Legal Clearances</h3>

              <div className="space-y-4 mb-6">
                {[
                  { title: "Tower Construction Clearance", status: "Approved" },
                  { title: "Structural Safety Certificate", status: "Certified" },
                  { title: "Fire Safety NOC", status: "Obtained" },
                  { title: "Floor Completion Certificates", status: "Up to 15th Floor" },
                  { title: "Lift Installation Approval", status: "Certified" },
                ].map((doc, idx) => (
                  <Card
                    key={idx}
                    className="p-4 flex items-center justify-between hover:shadow-md transition-all border-l-4 border-green-500"
                  >
                    <div>
                      <h4 className="font-bold text-base text-foreground">{doc.title}</h4>
                    </div>
                    <Badge className="bg-green-100 text-green-700 text-sm px-3 py-1">{doc.status}</Badge>
                  </Card>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                {property.reraNumber && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">RERA Number</p>
                    <p className="text-base font-bold text-foreground">{property.reraNumber}</p>
                  </div>
                )}
                {property.expectedCompletion && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Expected Completion</p>
                    <p className="text-base font-bold text-foreground">{property.expectedCompletion}</p>
                  </div>
                )}
                {property.developer && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-muted-foreground mb-1">Developer</p>
                    <p className="text-base font-bold text-foreground">{property.developer}</p>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="units">
            <div>
              <h3 className="text-xl font-bold mb-4">Available Units in this Tower</h3>
              {units.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {units.map((unit) => (
                    <Card key={unit.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative aspect-video">
                        <img
                          src={unit.image || "/placeholder.svg"}
                          alt={unit.name}
                          className="h-full w-full object-cover"
                        />
                        <Badge className="absolute top-2 left-2 bg-teal-600 text-white text-xs">{unit.type}</Badge>
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-base mb-2">{unit.name}</h4>
                        <p className="text-xl font-bold text-primary mb-2">{unit.price}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <Bed className="h-3 w-3" />
                            {unit.bhk}
                          </span>
                          <span className="flex items-center gap-1">
                            <Maximize className="h-3 w-3" />
                            {unit.area}
                          </span>
                        </div>
                        <Button className="w-full bg-primary text-white hover:bg-primary/90 h-9 text-sm" asChild>
                          <a href={`/unit/${unit.id}`}>View Details</a>
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-6 text-center">
                  <p className="text-sm text-muted-foreground">No units available at the moment.</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3">Location</h2>
          <Card className="overflow-hidden">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181813-cYCOHdP9tUMDSDfM9aopJIouftfON7.png"
              alt="Location Map"
              className="w-full h-[350px] object-cover"
            />
          </Card>
        </div>

        <div className="mb-6">
          <Card className="p-6 max-w-3xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-primary">Request Information</h3>
            <form className="space-y-4">
              <div>
                <label className="text-xs font-medium mb-1.5 block">Name</label>
                <Input placeholder="Your name" className="h-10 text-sm" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium mb-1.5 block">Email</label>
                  <Input type="email" placeholder="Your email" className="h-10 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium mb-1.5 block">Phone</label>
                  <Input type="tel" placeholder="Your phone number" className="h-10 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium mb-1.5 block">Message</label>
                <Textarea placeholder="I'm interested in this property..." rows={3} className="text-sm" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button className="h-10 bg-primary text-white hover:bg-primary/90 text-sm">Schedule a Visit</Button>
                <Button
                  variant="outline"
                  className="h-10 flex items-center gap-2 justify-center bg-transparent border-2 text-sm"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
