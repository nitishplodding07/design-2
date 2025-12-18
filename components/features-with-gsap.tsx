"use client"

import { useEffect, useRef } from "react"
import { MapPin, Users, Shield, Award, Building, Leaf } from "lucide-react"

export function FeaturesWithGsap() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        gsap.from(gridRef.current?.children || [], {
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
          },
          scale: 0.8,
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.4)",
        })
      })
    })
  }, [])

  const features = [
    {
      icon: MapPin,
      title: "Prime Location",
      description: "Strategically located in Mohali with excellent connectivity",
      image: "modern property location aerial view with roads and greenery",
    },
    {
      icon: Users,
      title: "Exclusive Community",
      description: "Housing society exclusively for IAS-PCS officers",
      image: "community gathering in modern residential complex",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "24/7 security with gated community access",
      image: "secure gated entrance of luxury residential society",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "World-class infrastructure and amenities",
      image: "modern luxury residential buildings with premium architecture",
    },
    {
      icon: Building,
      title: "Modern Infrastructure",
      description: "State-of-the-art facilities and utilities",
      image: "contemporary residential buildings with modern design",
    },
    {
      icon: Leaf,
      title: "Green Spaces",
      description: "Lush landscaping and eco-friendly environment",
      image: "beautiful landscaped gardens in residential society",
    },
  ]

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-cyan-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Us</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-600 max-w-3xl mx-auto px-4">
            Experience the perfect blend of luxury, security, and community living
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden border border-blue-100 hover:border-blue-300 transition-all duration-500 hover:shadow-2xl"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <img
                  src={`/.jpg?height=400&width=400&query=${feature.image}`}
                  alt={feature.title}
                  className="w-full h-full object-cover opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 md:p-8">
                <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg">
                  <feature.icon className="h-7 w-7 md:h-8 md:w-8 text-white" />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-blue-900 mb-3">{feature.title}</h3>
                <p className="text-sm md:text-base text-blue-600 leading-relaxed">{feature.description}</p>
              </div>

              {/* Decorative Element */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
