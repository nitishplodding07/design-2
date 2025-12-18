"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, RefreshCw, CreditCard, Bell, FileCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: FileText,
    title: "Plot Transfer Services",
    description: "Members interested in transferring or selling their plots can access our streamlined process.",
    link: "#transfer",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: RefreshCw,
    title: "Plot Exchange Program",
    description: "Exchange your existing plot with another member through our secure exchange platform.",
    link: "#exchange",
    gradient: "from-indigo-500 to-indigo-600",
  },
  {
    icon: CreditCard,
    title: "Smart Card Services",
    description: "Download and manage your club smart card information for seamless access to amenities.",
    link: "#smartcard",
    gradient: "from-cyan-500 to-cyan-600",
  },
  {
    icon: FileCheck,
    title: "Catering Services",
    description: "View and download tender documents for our premium catering services.",
    link: "#catering",
    gradient: "from-blue-600 to-blue-700",
  },
  {
    icon: Bell,
    title: "Official Notices",
    description: "Stay updated with corrigendums and important society announcements.",
    link: "#notices",
    gradient: "from-sky-500 to-sky-600",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">What We Offer</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            <span className="gradient-text">Member Services</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive services designed exclusively for our valued members
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="service-card service-card-glow shimmer group border-2 hover:border-primary/50 hover:shadow-2xl bg-card/50 backdrop-blur-sm scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg group-hover:shadow-2xl transition-all group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed mt-2">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="ghost"
                  className="p-0 h-auto text-primary hover:text-primary/80 font-semibold group/btn"
                >
                  Learn more
                  <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
