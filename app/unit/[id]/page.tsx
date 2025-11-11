import { Navbar } from "@/components/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bed, Bath, Maximize, Compass, Phone } from "lucide-react"
import { getPropertyById, getPropertyHierarchy, getParentProperty } from "@/lib/property-data"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { ImageCarousel } from "@/components/image-carousel"

export default function UnitDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyById(params.id)

  if (!property || property.type !== "unit") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold">Unit not found</h1>
        </div>
      </div>
    )
  }

  const hierarchy = getPropertyHierarchy(params.id)
  const parentTower = getParentProperty(property)

  const propertyImages = [
    property.image || "/placeholder.svg",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-09%20181640-U3ut1uPpaFn1iYvS1ftOzfFZOBS4mm.png",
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
              <Badge className="bg-teal-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                {property.status}
              </Badge>
              <Badge className="bg-blue-600 text-white text-xs px-3 py-1.5 shadow-lg backdrop-blur-sm bg-opacity-90">
                Premium
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="bg-gradient-to-br from-white to-teal-50/30 rounded-2xl p-6 shadow-lg border border-teal-100">
              <h1 className="text-3xl font-bold text-foreground mb-2 text-balance leading-tight">{property.name}</h1>
              <p className="text-sm text-muted-foreground mb-4">
                {parentTower ? `In ${parentTower.name}` : "Premium Unit"}
              </p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-teal-800 bg-clip-text text-transparent">
                  {property.price}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {property.bhk && (
                  <div className="bg-white p-4 rounded-xl border border-teal-100 hover:border-teal-500 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-teal-50 rounded-lg">
                        <Bed className="h-5 w-5 text-teal-600" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium">BHK</p>
                        <p className="text-lg font-bold text-foreground">{property.bhk.replace(" BHK", "")}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="bg-white p-4 rounded-xl border border-teal-100 hover:border-teal-500 hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-teal-50 rounded-lg">
                      <Bath className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Bath</p>
                      <p className="text-lg font-bold text-foreground">{property.bhk?.replace(" BHK", "") || "2"}</p>
                    </div>
                  </div>
                </div>
                {property.area && (
                  <div className="bg-white p-4 rounded-xl border border-teal-100 hover:border-teal-500 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-teal-50 rounded-lg">
                        <Maximize className="h-5 w-5 text-teal-600" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium">Carpet Area</p>
                        <p className="text-lg font-bold text-foreground">{property.area}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="bg-white p-4 rounded-xl border border-teal-100 hover:border-teal-500 hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-teal-50 rounded-lg">
                      <Compass className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">Facing</p>
                      <p className="text-lg font-bold text-foreground">West</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-4 rounded-xl mb-5 shadow-md">
                <h3 className="text-sm font-bold text-white mb-1.5">Special Features of This Unit</h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  {property.description ||
                    "Well-designed unit with modern amenities, premium fittings, and excellent natural lighting."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-700 hover:to-teal-800 h-11 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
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
            <TabsTrigger value="emi" className="text-sm">
              EMI Calculator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card className="p-6 mb-6 border-primary/20 shadow-md">
              <h2 className="text-2xl font-bold text-primary mb-3">About This Unit</h2>
              <p className="text-base text-foreground/80 leading-relaxed mb-4">
                {property.description ||
                  "This stunning unit offers modern luxury with spacious layout. The unit comes with premium fittings and is ready for immediate possession."}
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Unit Type & Number</p>
                  <p className="text-base font-bold text-foreground">{property.name.split("-")[2] || "Unit 501"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Tower</p>
                  <p className="text-base font-bold text-foreground">{parentTower?.name || "Tower A"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Exact Price</p>
                  <p className="text-base font-bold text-primary">{property.price}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Carpet Area</p>
                  <p className="text-base font-bold text-foreground">{property.area}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Super Built-up Area</p>
                  <p className="text-base font-bold text-foreground">
                    {property.area ? `${Number.parseInt(property.area) + 150} sq.ft` : "750 sq.ft"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Status</p>
                  <Badge className="bg-green-100 text-green-700">{property.status}</Badge>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Floor Level</p>
                  <p className="text-base font-bold text-foreground">{property.floorLevel || "5th Floor"}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Facing / View</p>
                  <p className="text-base font-bold text-foreground">{property.facing || "West Facing"}</p>
                </div>
              </div>

              {/* Unit Features */}
              <div className="mt-6 bg-gradient-to-r from-teal-50 to-cyan-50 p-5 rounded-xl border border-teal-200">
                <h4 className="font-bold text-base mb-3 text-teal-800">Unit Features & Description</h4>
                <ul className="space-y-2 text-sm text-teal-700">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Spacious living and dining area with ample natural light</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Master bedroom with attached bathroom and wardrobe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Modular kitchen with granite countertop</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>Large balcony with scenic views</span>
                  </li>
                </ul>
              </div>
            </Card>

            {/* Room-wise Details */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-primary">Room-wise Details</h3>
              <div className="grid gap-3">
                <Card className="p-4 hover:shadow-md transition-all">
                  <h4 className="font-semibold text-base mb-2">Living & Dining Area</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Spacious 18' x 12' area with vitrified tiles flooring and excellent natural lighting
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      Vitrified Tiles
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      LED Lights
                    </Badge>
                  </div>
                </Card>
                <Card className="p-4 hover:shadow-md transition-all">
                  <h4 className="font-semibold text-base mb-2">Master Bedroom</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Well-appointed 12' x 12' room with wooden flooring and attached bathroom
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      Wooden Flooring
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Attached Bathroom
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Wardrobe
                    </Badge>
                  </div>
                </Card>
                <Card className="p-4 hover:shadow-md transition-all">
                  <h4 className="font-semibold text-base mb-2">Kitchen</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Modular kitchen 8' x 10' with granite countertop and premium fittings
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      Granite Counter
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Modular Design
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Chimney Point
                    </Badge>
                  </div>
                </Card>
                <Card className="p-4 hover:shadow-md transition-all">
                  <h4 className="font-semibold text-base mb-2">Balcony</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Large balcony with west-facing scenic views, perfect for relaxation
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      West Facing
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Spacious
                    </Badge>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="features">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 text-primary">Flat-Specific Amenities</h3>

              <div className="mb-6">
                <h4 className="font-bold text-base mb-3 text-foreground">Flooring</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Vitrified Tiles - Living & Dining",
                    "Wooden Flooring - Bedrooms",
                    "Anti-skid Tiles - Bathrooms",
                    "Granite - Kitchen Counter",
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border">
                      <span className="text-teal-600 font-bold">✓</span>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-base mb-3 text-foreground">Premium Fittings & Fixtures</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Premium Sanitaryware (Kohler/Jaquar)",
                    "Designer CP Fittings",
                    "Modular Switches (Legrand)",
                    "LED Lighting Fixtures",
                    "Video Door Phone System",
                    "Home Automation Points",
                    "Split AC Provision in All Rooms",
                    "Geyser in Bathrooms",
                  ].map((fitting, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-3 bg-white rounded-lg border hover:border-teal-500 hover:shadow-md transition-all"
                    >
                      <span className="text-teal-600 font-bold">★</span>
                      <span className="text-sm font-medium">{fitting}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-200">
                <h4 className="font-bold text-lg mb-3 text-blue-800">Safety Features</h4>
                <ul className="space-y-2 text-sm text-blue-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>CCTV Surveillance in common areas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Intercom facility for internal communication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Fire safety equipment on every floor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Earthquake resistant RCC structure</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-xl border border-green-200">
                <h4 className="font-bold text-lg mb-3 text-green-800">Floor & Unit Facing Advantages</h4>
                <ul className="space-y-2 text-sm text-green-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">★</span>
                    <span>West-facing ensures beautiful sunset views</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">★</span>
                    <span>5th floor provides perfect balance - not too high, not ground level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">★</span>
                    <span>Away from road noise yet easily accessible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">★</span>
                    <span>Corner unit provides additional ventilation and privacy</span>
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
                  { title: "Sale Deed / Purchase Agreement", status: "Ready" },
                  {
                    title: "Possession Certificate",
                    status: property.status === "Ready" ? "Available" : "On Completion",
                  },
                  { title: "No Objection Certificates (NOCs)", status: "All Obtained" },
                  { title: "Occupation Certificate", status: "In Process" },
                  { title: "Utility Connection Documents", status: "Available" },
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

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Unit Number</p>
                  <p className="text-base font-bold text-foreground">{property.name}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Ownership Type</p>
                  <p className="text-base font-bold text-foreground">Freehold</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Carpet Area (Registered)</p>
                  <p className="text-base font-bold text-foreground">{property.area}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Status</p>
                  <Badge className="bg-green-100 text-green-700">{property.status}</Badge>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 p-5 rounded-xl border border-blue-200">
                <h4 className="font-bold text-base mb-2 text-blue-800">Legal Assurance</h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                  All legal documents are verified and registered. Clear title with no encumbrances. Complete
                  transparency in documentation process with lawyer assistance available.
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="emi">
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-2xl font-bold mb-5 text-primary">Pricing & Payment Details</h3>

                <div className="grid gap-5 md:grid-cols-2 mb-6">
                  <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-5 rounded-xl border border-teal-200">
                    <p className="text-sm text-teal-700 mb-2">Unit Price</p>
                    <p className="text-3xl font-bold text-teal-800">{property.price}</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200">
                    <p className="text-sm text-blue-700 mb-2">Price per sq.ft</p>
                    <p className="text-3xl font-bold text-blue-800">₹8,500</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <h4 className="font-bold text-lg text-foreground">Payment Breakdown</h4>
                  <div className="space-y-3">
                    {[
                      { stage: "Booking Amount (10%)", amount: "₹7,00,000" },
                      { stage: "On Agreement (20%)", amount: "₹14,00,000" },
                      { stage: "During Construction (50%)", amount: "₹35,00,000" },
                      { stage: "On Possession (20%)", amount: "₹14,00,000" },
                    ].map((payment, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border hover:shadow-md transition-all"
                      >
                        <span className="font-semibold text-sm">{payment.stage}</span>
                        <span className="font-bold text-base text-primary">{payment.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-5">
                  <h4 className="font-bold text-lg mb-4 text-foreground">Additional Costs</h4>
                  <div className="space-y-2.5">
                    {[
                      { item: "Stamp Duty & Registration", cost: "~5-7% of property value" },
                      { item: "GST (if applicable)", cost: "1-5% as per govt. rules" },
                      { item: "Maintenance Deposit", cost: "₹50,000 - ₹1,00,000" },
                      { item: "Car Parking (if additional)", cost: "₹2,00,000 - ₹3,00,000" },
                    ].map((cost, idx) => (
                      <div key={idx} className="flex justify-between text-sm p-3 bg-gray-50 rounded-lg">
                        <span className="text-muted-foreground">{cost.item}</span>
                        <span className="font-semibold">{cost.cost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-white to-blue-50">
                <h3 className="text-2xl font-bold mb-5 text-primary">EMI Calculator</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-foreground">Loan Amount (₹)</label>
                    <Input type="number" placeholder="₹56,00,000" defaultValue="5600000" className="h-12 text-base" />
                    <p className="text-xs text-muted-foreground mt-1">Typically 80% of property value</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-foreground">
                      Interest Rate (% per annum)
                    </label>
                    <Input type="number" placeholder="8.5" defaultValue="8.5" step="0.1" className="h-12 text-base" />
                    <p className="text-xs text-muted-foreground mt-1">Current home loan rates: 8.5% - 9.5%</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-2 block text-foreground">Loan Tenure (Years)</label>
                    <Input type="number" placeholder="20" defaultValue="20" className="h-12 text-base" />
                    <p className="text-xs text-muted-foreground mt-1">Choose between 5 to 30 years</p>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                    Calculate EMI
                  </Button>

                  <div className="mt-6 p-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl border-2 border-blue-300">
                    <p className="text-sm text-blue-800 mb-2 font-medium">Estimated Monthly EMI</p>
                    <p className="text-4xl font-bold text-blue-900 mb-3">₹47,754</p>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="text-center">
                        <p className="text-xs text-blue-700">Principal</p>
                        <p className="font-bold text-blue-900">₹56L</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-blue-700">Interest</p>
                        <p className="font-bold text-blue-900">₹58.6L</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-blue-700">Total</p>
                        <p className="font-bold text-blue-900">₹1.14Cr</p>
                      </div>
                    </div>
                    <p className="text-xs text-blue-700">
                      *This is an approximate calculation based on reducing balance method
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300">
                <h4 className="font-bold text-xl mb-4 text-green-800">Special Financing Offers</h4>
                <ul className="space-y-3 text-sm text-green-700">
                  <li className="flex items-start gap-3 p-3 bg-white rounded-lg">
                    <span className="text-green-600 font-bold text-xl">★</span>
                    <div>
                      <p className="font-semibold text-green-800">Pre-approved Home Loans</p>
                      <p className="text-xs">From HDFC, ICICI, SBI, and other leading banks</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-white rounded-lg">
                    <span className="text-green-600 font-bold text-xl">★</span>
                    <div>
                      <p className="font-semibold text-green-800">0% Processing Fee</p>
                      <p className="text-xs">On select partner banks - Save up to ₹50,000</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-white rounded-lg">
                    <span className="text-green-600 font-bold text-xl">★</span>
                    <div>
                      <p className="font-semibold text-green-800">Flexible Payment Plans</p>
                      <p className="text-xs">Construction-linked, subvention schemes available</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 p-3 bg-white rounded-lg">
                    <span className="text-green-600 font-bold text-xl">★</span>
                    <div>
                      <p className="font-semibold text-green-800">Special Interest Rates</p>
                      <p className="text-xs">Lower rates for women buyers and salaried professionals</p>
                    </div>
                  </li>
                </ul>
              </Card>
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
