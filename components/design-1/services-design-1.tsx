import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, RefreshCw, CreditCard, Utensils, Bell } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Plot Transfer Services",
    description: "Seamless transfer process for members interested in selling their plots",
    link: "#transfer",
  },
  {
    icon: RefreshCw,
    title: "Plot Exchange Program",
    description: "Exchange your plot with other members for better locations",
    link: "#exchange",
  },
  {
    icon: CreditCard,
    title: "Smart Card Registration",
    description: "Download smart card information forms for club membership",
    link: "#smartcard",
  },
  {
    icon: Utensils,
    title: "Catering Services",
    description: "Premium catering tender services for events and functions",
    link: "#catering",
  },
  {
    icon: Bell,
    title: "Corrigendum & Notices",
    description: "Stay updated with latest society announcements and notices",
    link: "#notices",
  },
]

export function ServicesDesign1() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Member Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive services designed exclusively for our valued members
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary"
              >
                <CardHeader>
                  <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Icon className="h-7 w-7 text-primary group-hover:text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
