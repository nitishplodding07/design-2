import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function HeroDesign5() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-white via-blue-50/50 to-white">
      <div className="container px-4 py-20">
        {/* Header with Image Grid */}
        <div className="grid lg:grid-cols-5 gap-8 mb-20">
          {/* Text Content */}
          <div className="lg:col-span-3 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-white border-2 border-primary rounded-full text-primary font-semibold text-sm shadow-sm">
                Premium Housing Society
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-primary">
                The Punjab IAS-PCS Officers Cooperative House Building Society Ltd.
              </h1>
              <div className="flex items-center gap-4">
                <div className="h-1 w-20 bg-secondary" />
                <span className="text-3xl font-bold text-secondary">Mohali</span>
              </div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              An exclusive residential community offering unparalleled living standards, premium amenities, and a
              trusted environment for IAS-PCS officers and their families.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-lg px-8">
                Join Our Community
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Download Brochure
              </Button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            <div
              className="rounded-2xl overflow-hidden shadow-lg h-48 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/image.png')",
              }}
            />
            <div
              className="rounded-2xl overflow-hidden shadow-lg h-48 bg-cover bg-center mt-8"
              style={{
                backgroundImage: "url('/modern-villa.png')",
              }}
            />
            <div
              className="rounded-2xl overflow-hidden shadow-lg h-48 bg-cover bg-center -mt-8"
              style={{
                backgroundImage: "url('/property-gardens-landscape.jpg')",
              }}
            />
            <div
              className="rounded-2xl overflow-hidden shadow-lg h-48 bg-cover bg-center"
              style={{
                backgroundImage: "url('/placeholder.svg?height=300&width=400')",
              }}
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-primary mb-4">Member Services & Resources</h2>
            <p className="text-xl text-muted-foreground">Everything you need, all in one place</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Members Interested in Transferring the Plots (Selling Plots)",
                color: "bg-primary",
              },
              {
                title: "Members Interested in Exchange the Plots",
                color: "bg-secondary",
              },
              {
                title: "View/Download the Smart Card Information form for Club",
                color: "bg-primary",
              },
              {
                title: "View/Download Tender for Catering Services",
                color: "bg-secondary",
              },
              {
                title: "CORRIGENDUM",
                color: "bg-primary",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer border-2 hover:border-primary"
              >
                <div
                  className={`h-2 w-16 ${service.color} rounded-full mb-4 group-hover:w-full transition-all duration-300`}
                />
                <h3 className="text-lg font-semibold text-primary mb-3 leading-tight">{service.title}</h3>
                <span className="text-secondary font-semibold group-hover:gap-2 flex items-center transition-all">
                  Access Now
                  <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </Card>
            ))}
            <Card className="p-6 bg-gradient-to-br from-primary to-secondary text-white flex flex-col justify-center items-center text-center hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg">Satisfied Members</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
