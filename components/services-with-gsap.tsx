"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, RefreshCw, CreditCard, Utensils, Bell, ArrowRight } from "lucide-react"

export function ServicesWithGsap() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

useEffect(() => {
  let ctx: any

  ;(async () => {
    const { gsap } = await import("gsap")
    const { ScrollTrigger } = await import("gsap/ScrollTrigger")

    gsap.registerPlugin(ScrollTrigger)

    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    ctx = gsap.context(() => {
      /* Title */
      gsap.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            once: true,
          },
        }
      )

      const cards = gsap.utils.toArray(cardsRef.current?.children || [])

      /* Cards timeline */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
          end: "top 30%",
          scrub: 0.6, // ← smooth inertia
        },
      })

      tl.fromTo(
        cards,
        {
          y: 50,
          opacity: 0,
          scale: 0.94,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08, // micro stagger
          force3D: true,
        }
      )
    }, sectionRef)
  })()

  return () => ctx?.revert()
}, [])


  const services = [
    {
      icon: FileText,
      title: "Members Interested in Transferring Plots",
      description: "Seamlessly transfer your plot to interested members with our streamlined process",
      color: "from-blue-600 to-blue-400",
      link: "#transfer",
    },
    {
      icon: RefreshCw,
      title: "Members Interested in Exchange the Plots",
      description: "Exchange your plot with other members to find your perfect location",
      color: "from-blue-500 to-cyan-400",
      link: "#exchange",
    },
    {
      icon: CreditCard,
      title: "Smart Card Information Form",
      description: "View and download the Smart Card information form for club access",
      color: "from-cyan-500 to-blue-500",
      link: "#smartcard",
    },
    {
      icon: Utensils,
      title: "Tender for Catering Services",
      description: "Download tender documents for catering services at society facilities",
      color: "from-blue-700 to-cyan-500",
      link: "#catering",
    },
    {
      icon: Bell,
      title: "CORRIGENDUM",
      description: "Important notices and updates for all society members",
      color: "from-cyan-600 to-blue-600",
      link: "#corrigendum",
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url('/abstract-geometric-pattern.png')", backgroundSize: "100px 100px" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
              MEMBER SERVICES
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-600 max-w-3xl mx-auto">
            Access all the services you need as a valued member of our society
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="service-card-3d group border-0 overflow-hidden bg-white hover:shadow-2xl transition-all duration-500"
            >
              <CardContent className="p-0">
               
                <div className="p-6 md:p-8">
                  <div
                    className={`h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                  >
                    <service.icon className="h-7 w-7 md:h-8 md:w-8 text-white" />
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm md:text-base text-blue-600 mb-6 leading-relaxed">{service.description}</p>

                  <Button className="w-full">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                {/* Hover Effect */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        .service-card-3d {
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .service-card-3d:hover {
          transform: translateY(-12px) rotateX(5deg);
        }
      `}</style>
    </section>
  )
}
