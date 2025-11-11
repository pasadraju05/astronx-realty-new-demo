import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bed, Bath, Maximize, MapPin, Building2, Phone } from "lucide-react"
import { getPropertyById, getChildProperties, getPropertyHierarchy } from "@/lib/property-data"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { ImageCarousel } from "@/components/image-carousel"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)

  if (!property || property.type !== "project") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold">Property not found</h1>
        </div>
      </div>
    )
  }

  const hierarchy = getPropertyHierarchy(params.id)
  const towers = getChildProperties(params.id)

  const propertyImages = [
    property.image || "/placeholder.svg",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181752-UuquMi0nldFmO2KxvF8Mv5L2W7dOZM.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181730-lqAskIATLrpzbhUDxs3clXt3q0GUdj.png",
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
              <Badge className="bg-primary text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                {property.status}
              </Badge>
              <Badge className="bg-green-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                Legally Verified
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-6 shadow-lg border border-blue-100">
              <h1 className="text-3xl font-bold text-foreground mb-2 text-balance leading-tight">{property.name}</h1>
              <p className="text-sm text-muted-foreground mb-4 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {property.location}
              </p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {property.price}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-white p-4 rounded-xl border border-blue-100 hover:border-primary hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 rounded-lg">
                      <Bed className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">BHK</p>
                      <p className="text-lg font-bold text-foreground">{property.bhk || "N/A"}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-blue-100 hover:border-primary hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 rounded-lg">
                      <Bath className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Bath</p>
                      <p className="text-lg font-bold text-foreground">2</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-blue-100 hover:border-primary hover:shadow-md transition-all col-span-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 rounded-lg">
                      <Maximize className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Carpet Area</p>
                      <p className="text-lg font-bold text-foreground">{property.area}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-xl mb-5 shadow-md">
                <h3 className="text-sm font-bold text-white mb-1.5">Exclusive 12% Discount on Interior Work!</h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  Book Your Home at {property.name.split("-")[0]} & Get 12% OFF on Interior Work when you choose SBSCI
                  for your home design!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 h-11 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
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

        <Tabs defaultValue="overview" className="mb-8">
          <TabsList className="w-full grid grid-cols-4 mb-6 h-12 bg-muted/50">
            <TabsTrigger
              value="overview"
              className="text-sm font-semibold data-[state=active]:bg-white data-[state=active]:shadow-md"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="features"
              className="text-sm font-semibold data-[state=active]:bg-white data-[state=active]:shadow-md"
            >
              Features
            </TabsTrigger>
            <TabsTrigger
              value="legal"
              className="text-sm font-semibold data-[state=active]:bg-white data-[state=active]:shadow-md"
            >
              Legal Details
            </TabsTrigger>
            <TabsTrigger
              value="towers"
              className="text-sm font-semibold data-[state=active]:bg-white data-[state=active]:shadow-md"
            >
              Tower Listings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="p-6 mb-6 border-primary/20 shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-3">Welcome to Your Dream Home</h2>
              <p className="text-base text-foreground/80 leading-relaxed mb-4">
                {property.description ||
                  "Arista Skyline is a premium residential project offering 1 BHK & 2 BHK flats with 41+ world-class amenities and Mivan construction quality."}
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Developer</p>
                  <p className="text-base font-bold text-foreground">{property.developer || "Arista Group"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Launch Year</p>
                  <p className="text-base font-bold text-foreground">{property.launchYear || "2024"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Possession Date</p>
                  <p className="text-base font-bold text-foreground">{property.expectedCompletion}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Price Range</p>
                  <p className="text-base font-bold text-primary">{property.price}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Project Area</p>
                  <p className="text-base font-bold text-foreground">{property.totalArea || "5 Acres"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Total Floors</p>
                  <p className="text-base font-bold text-foreground">{property.totalFloors || "G+27"}</p>
                </div>
              </div>

              {/* Connectivity Section */}
              <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 p-5 rounded-xl">
                <h4 className="font-bold text-base mb-3 text-foreground flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Connectivity & Conveniences
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Dombivli Station (10 mins)",
                    "D-Mart (8 mins)",
                    "Mahavir Hospital (2 mins)",
                    "Schools & Colleges Nearby",
                    "Shopping Complex (5 mins)",
                    "Highway Access (15 mins)",
                  ].map((conn, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                      <span>{conn}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="features">
            <Card className="p-6">
              {/* Construction Status */}
              {property.constructionProgress && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                    <Building2 className="h-6 w-6" />
                    Construction Status & Progress
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-foreground">Current Progress</span>
                        <span className="text-2xl font-bold text-primary">{property.constructionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4">
                        <div
                          className="bg-gradient-to-r from-primary to-blue-600 h-4 rounded-full transition-all shadow-lg"
                          style={{ width: `${property.constructionProgress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-3">
                      <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-blue-100">
                        <p className="text-3xl font-bold text-primary mb-1">{property.constructionProgress}%</p>
                        <p className="text-xs text-muted-foreground font-medium">Progress</p>
                      </Card>
                      <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-blue-100">
                        <p className="text-3xl font-bold text-primary mb-1">--</p>
                        <p className="text-xs text-muted-foreground font-medium">Months Left</p>
                      </Card>
                      {property.totalFloors && (
                        <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-blue-100">
                          <p className="text-3xl font-bold text-primary mb-1">{property.totalFloors}</p>
                          <p className="text-xs text-muted-foreground font-medium">Total Floors</p>
                        </Card>
                      )}
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                      <h4 className="font-bold text-base mb-2 text-blue-800">Construction Quality</h4>
                      <p className="text-sm text-blue-700 leading-relaxed">
                        {property.constructionQuality ||
                          "Built with Durable & Long-Lasting Mivan Technology ensuring superior strength, faster construction, and perfect finishes."}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Project Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4 text-primary">41+ World-Class Facilities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 p-3 bg-white rounded-lg border hover:border-primary hover:shadow-md transition-all"
                      >
                        <div className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
                        <span className="text-sm font-medium">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security & Facilities */}
              <div className="mb-6">
                <h4 className="font-bold text-base mb-3 text-foreground">Security & Power</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "24x7 Security with CCTV",
                    "Biometric Access Control",
                    "100% Power Backup",
                    "Video Door Phone",
                    "Fire Safety Systems",
                    "Intercom Facility",
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <span className="text-green-600 font-bold text-lg">✓</span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Highlights */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-bold text-lg mb-3 text-green-800">Investment Highlights</h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold text-lg">★</span>
                    <span>Prime location with excellent connectivity to Mumbai & Thane</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold text-lg">★</span>
                    <span>High appreciation potential in rapidly developing area</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold text-lg">★</span>
                    <span>Reputed builder with track record of timely delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold text-lg">★</span>
                    <span>Flexible payment plans with special launch offers</span>
                  </li>
                </ul>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="legal">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-primary">Legal Documents & Approvals</h3>

              <div className="space-y-4 mb-6">
                {[
                  { title: "RERA Certificate", status: "Verified", number: property.reraNumber || "P51700012345" },
                  { title: "Project Approvals (CC, EC, OC)", status: "Approved" },
                  { title: "Sale Agreement Template", status: "Available" },
                  { title: "Local Permissions & NOCs", status: "Obtained" },
                  { title: "Structural Safety Certificate", status: "Certified" },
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

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Developer</p>
                  <p className="text-base font-bold text-foreground">{property.developer || "Arista Group"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Possession Date</p>
                  <p className="text-base font-bold text-foreground">{property.expectedCompletion}</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="towers">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Available Towers in this Project</h3>
              {towers.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {towers.map((tower) => (
                    <Card
                      key={tower.id}
                      className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-border/50 hover:border-primary/30"
                    >
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={tower.image || "/placeholder.svg"}
                          alt={tower.name}
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <Badge className="absolute top-3 left-3 bg-orange-600 text-white text-sm px-3 py-1.5 shadow-lg">
                          {tower.type}
                        </Badge>
                      </div>
                      <div className="p-5">
                        <h4 className="font-bold text-lg mb-3 group-hover:text-primary transition-colors">
                          {tower.name}
                        </h4>
                        <p className="text-2xl font-bold gradient-primary bg-clip-text text-transparent mb-3">
                          {tower.price}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1.5">
                            <Building2 className="h-4 w-4" />
                            {tower.totalFloors} Floors
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Maximize className="h-4 w-4" />
                            {tower.area}
                          </span>
                        </div>
                        <Button
                          className="w-full gradient-primary text-white hover:opacity-90 h-11 text-base font-semibold shadow-md hover:shadow-lg transition-all"
                          asChild
                        >
                          <a href={`/tower/${tower.id}`}>View Details</a>
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center border-dashed">
                  <p className="text-base text-muted-foreground">No towers available at the moment.</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-5 text-foreground">Location</h2>
          <Card className="overflow-hidden shadow-lg">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181813-cYCOHdP9tUMDSDfM9aopJIouftfON7.png"
              alt="Location Map"
              className="w-full h-[400px] object-cover"
            />
          </Card>
        </div>

        <div className="mb-8">
          <Card className="p-8 max-w-3xl mx-auto shadow-xl border-border/50">
            <h3 className="text-2xl font-bold mb-6 text-primary">Request Information</h3>
            <form className="space-y-5">
              <div>
                <label className="text-sm font-semibold mb-2 block text-foreground">Name</label>
                <Input placeholder="Your name" className="h-12 text-base" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-semibold mb-2 block text-foreground">Email</label>
                  <Input type="email" placeholder="Your email" className="h-12 text-base" />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block text-foreground">Phone</label>
                  <Input type="tel" placeholder="Your phone number" className="h-12 text-base" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block text-foreground">Message</label>
                <Textarea placeholder="I'm interested in this property..." rows={4} className="text-base" />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <Button className="h-12 gradient-primary text-white hover:opacity-90 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                  Schedule a Visit
                </Button>
                <Button
                  variant="outline"
                  className="h-12 flex items-center gap-2 justify-center border-2 text-base font-semibold hover:bg-green-50 hover:border-green-500 hover:text-green-700 transition-all bg-transparent"
                >
                  <Phone className="h-5 w-5" />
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
