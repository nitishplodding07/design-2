import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Members Interested in Transferring the Plots (Selling Plots)",
    description: "Streamlined process for members looking to transfer their plot ownership",
    bgImage: "/modern-property-transfer.jpg",
  },
  {
    title: "Members Interested in Exchange the Plots",
    description: "Convenient plot exchange program for better location preferences",
    bgImage: "/property-exchange-handshake.jpg",
  },
  {
    title: "View/Download the Smart Card Information form for Club",
    description: "Access your club membership smart card details instantly",
    bgImage: "/modern-club-membership-card.jpg",
  },
  {
    title: "View/Download Tender for Catering Services",
    description: "Review and download catering service tender documents",
    bgImage: "/professional-catering-service.jpg",
  },
  {
    title: "CORRIGENDUM",
    description: "Stay informed with latest corrections and official notices",
    bgImage: "/official-document-notice.jpg",
  },
]

export function ServicesDesign2() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4">
        <div className="max-w-3xl mb-16">
          <h2 className="text-5xl font-bold text-primary mb-6">Our Member Services</h2>
          <p className="text-xl text-muted-foreground">Comprehensive solutions tailored for every member's needs</p>
        </div>

        <div className="space-y-6">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="grid md:grid-cols-3 gap-0">
                <div
                  className="relative h-64 md:h-auto bg-cover bg-center"
                  style={{ backgroundImage: `url('${service.bgImage}')` }}
                >
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
                </div>
                <div className="md:col-span-2 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>
                  <div>
                    <Button
                      variant="outline"
                      className="group-hover:bg-primary group-hover:text-white transition-colors bg-transparent"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
