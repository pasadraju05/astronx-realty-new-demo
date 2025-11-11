import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Building2, Phone, Maximize, Bed } from "lucide-react"
import { getPropertyById, getChildProperties, getPropertyHierarchy } from "@/lib/property-data"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { ImageCarousel } from "@/components/image-carousel"

export default function TownshipDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)

  if (!property || property.type !== "township") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold">Township not found</h1>
        </div>
      </div>
    )
  }

  const hierarchy = getPropertyHierarchy(params.id)
  const projects = getChildProperties(params.id)

  const propertyImages = [
    property.image || "/placeholder.svg",
    "/green-residential-township-with-modern-buildings.jpg",
    "/metro-station-near-modern-township.jpg",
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
              <Badge className="bg-purple-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                {property.status}
              </Badge>
              <Badge className="bg-green-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                Legally Verified
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="bg-gradient-to-br from-white to-purple-50/30 rounded-2xl p-6 shadow-lg border border-purple-100">
              <h1 className="text-3xl font-bold text-foreground mb-2 text-balance leading-tight">{property.name}</h1>
              <p className="text-sm text-muted-foreground mb-4 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-purple-600" />
                {property.location}
              </p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                  {property.price}
                </span>
                <Badge className="bg-green-100 text-green-700 text-xs">Best Value</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-white p-4 rounded-xl border border-purple-100 hover:border-purple-500 hover:shadow-md transition-all">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Area Range</p>
                    <p className="text-lg font-bold text-foreground">{property.area}</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-purple-100 hover:border-purple-500 hover:shadow-md transition-all">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Configuration</p>
                    <p className="text-lg font-bold text-foreground">{property.bhk}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 rounded-xl mb-5 shadow-md">
                <h3 className="text-sm font-bold text-white mb-1.5">Township Launch Offer - Limited Period!</h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  Book your home in Phase 1 and get special pricing with flexible payment plans and zero hidden charges!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 h-11 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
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
            <TabsTrigger value="projects" className="text-sm">
              Project Listings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="p-6 mb-6 border-primary/20 shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-3">Welcome to {property.name.split("-")[0]}</h2>
              <p className="text-base text-foreground/80 leading-relaxed mb-4">
                {property.description ||
                  "Green Valley is a sprawling township spread across acres with world-class amenities and green spaces."}
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Developer</p>
                  <p className="text-base font-bold text-foreground">{property.developer || "Premium Developers"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Total Area</p>
                  <p className="text-base font-bold text-foreground">{property.totalArea || "25 Acres"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Projected Possession</p>
                  <p className="text-base font-bold text-foreground">{property.expectedCompletion}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Starting Price</p>
                  <p className="text-base font-bold text-primary">{property.price}</p>
                </div>
              </div>

              {property.nearby && property.nearby.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-bold text-base mb-3 text-foreground">Nearby Landmarks</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {property.nearby.map((place, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <span>{place}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-primary">Township Highlights</h3>

              {property.highlights && property.highlights.length > 0 && (
                <div className="space-y-3 mb-6">
                  {property.highlights.map((highlight, idx) => (
                    <Card key={idx} className="p-4 bg-gradient-to-r from-blue-50 to-white border-l-4 border-primary">
                      <h4 className="font-bold text-base mb-2 text-foreground">{highlight.title}</h4>
                      <p className="text-sm text-muted-foreground">{highlight.description}</p>
                    </Card>
                  ))}
                </div>
              )}

              {/* Construction Status */}
              {property.constructionProgress && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    Development Status
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Current Progress</span>
                        <span className="text-lg font-bold text-primary">{property.constructionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-primary to-blue-600 h-3 rounded-full transition-all"
                          style={{ width: `${property.constructionProgress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-3">
                      <Card className="p-4 text-center bg-blue-50">
                        <p className="text-3xl font-bold text-primary mb-1">{property.constructionProgress}%</p>
                        <p className="text-xs text-muted-foreground">Progress</p>
                      </Card>
                      <Card className="p-4 text-center bg-blue-50">
                        <p className="text-3xl font-bold text-primary mb-1">
                          {property.expectedCompletion?.split(" ")[0] || "--"}
                        </p>
                        <p className="text-xs text-muted-foreground">Expected Completion</p>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {/* Township Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-3">Community Amenities & Facilities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 p-3 bg-white rounded-lg border hover:border-primary hover:shadow-md transition-all"
                      >
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Eco-friendly & Tech Features */}
              <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-bold text-base mb-3 text-green-800">Eco-Friendly & Investor Benefits</h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>70% open green spaces with landscaped gardens</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Rainwater harvesting & solar power systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>High appreciation potential with excellent ROI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>Smart township with IoT-enabled infrastructure</span>
                  </li>
                </ul>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="legal">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-primary">Legal Documents & Certificates</h3>

              <div className="space-y-4 mb-6">
                {[
                  {
                    title: "RERA Registration Certificate",
                    status: "Verified",
                    number: property.reraNumber || "P51700012345",
                  },
                  { title: "Land Title Documents", status: "Clear Title" },
                  { title: "Master Plan / Layout Approvals", status: "Approved" },
                  { title: "Environmental Clearance (EC)", status: "Obtained" },
                  { title: "Commencement Certificate (CC)", status: "Issued" },
                  { title: "Occupation Certificate (OC)", status: "In Progress" },
                ].map((doc, idx) => (
                  <Card
                    key={idx}
                    className="p-4 flex items-center justify-between hover:shadow-md transition-all border-l-4 border-green-500"
                  >
                    <div>
                      <h4 className="font-bold text-base text-foreground mb-1">{doc.title}</h4>
                      {doc.number && <p className="text-sm text-muted-foreground">{doc.number}</p>}
                    </div>
                    <Badge className="bg-green-100 text-green-700 text-sm px-3 py-1">{doc.status}</Badge>
                  </Card>
                ))}
              </div>

              <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
                <h4 className="font-bold text-base mb-2 text-blue-800">Legal Transparency</h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                  All legal documents are verified and available for inspection. Our commitment to transparency ensures
                  your investment is safe and secure.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <div>
              <h3 className="text-xl font-bold mb-4">Available Projects in this Township</h3>
              {projects.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative aspect-video">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.name}
                          className="h-full w-full object-cover"
                        />
                        <Badge className="absolute top-2 left-2 bg-blue-600 text-white text-xs">{project.type}</Badge>
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-base mb-2">{project.name}</h4>
                        <p className="text-xl font-bold text-primary mb-2">{project.price}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <Bed className="h-3 w-3" />
                            {project.bhk}
                          </span>
                          <span className="flex items-center gap-1">
                            <Maximize className="h-3 w-3" />
                            {project.area}
                          </span>
                        </div>
                        <Button className="w-full bg-primary text-white hover:bg-primary/90 h-9 text-sm" asChild>
                          <a href={`/project/${project.id}`}>View Details</a>
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-6 text-center">
                  <p className="text-sm text-muted-foreground">No projects available at the moment.</p>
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
