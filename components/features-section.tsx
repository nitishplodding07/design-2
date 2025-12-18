"use client"

import { Card } from "@/components/ui/card"
import { Home, Users, Shield, Award } from "lucide-react"

const features = [
  {
    icon: Home,
    title: "Premium Plots",
    description: "Well-planned residential plots with modern infrastructure and amenities",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Exclusive Community",
    description: "A prestigious society exclusively for IAS-PCS officers and their families",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Shield,
    title: "Secure & Transparent",
    description: "Complete transparency in all transactions with secure documentation",
    gradient: "from-cyan-500 to-sky-500",
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "Premium construction standards and regular quality checks",
    gradient: "from-blue-600 to-indigo-600",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background with property image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/beautiful-modern-residential-houses-in-a-housing.jpg"
          alt="Housing Society"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/95" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">Our Strengths</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
            <span className="gradient-text">Why Choose Us</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Excellence in every aspect of housing and community development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="text-center p-8 hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/40 bg-white/80 backdrop-blur-sm group cursor-pointer scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-6">
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6`}
                >
                  <feature.icon className="h-10 w-10 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
