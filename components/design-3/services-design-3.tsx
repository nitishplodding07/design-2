import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const services = [
  {
    title: "Members Interested in Transferring the Plots (Selling Plots)",
    number: "01",
  },
  {
    title: "Members Interested in Exchange the Plots",
    number: "02",
  },
  {
    title: "View/Download the Smart Card Information form for Club",
    number: "03",
  },
  {
    title: "View/Download Tender for Catering Services",
    number: "04",
  },
  {
    title: "CORRIGENDUM",
    number: "05",
  },
]

export function ServicesDesign3() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white">
      <div className="container px-4">
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
            Member Services
          </div>
          <h2 className="text-5xl font-bold text-primary mb-4">What We Offer</h2>
          <div className="h-1 w-24 bg-secondary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-secondary"
            >
              <div className="absolute top-0 right-0 text-9xl font-bold text-primary/5 group-hover:text-secondary/10 transition-colors">
                {service.number}
              </div>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold flex-shrink-0">
                    {service.number}
                  </div>
                  <CardTitle className="text-xl leading-tight">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="text-primary p-0 h-auto font-semibold">
                  Access Service →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
