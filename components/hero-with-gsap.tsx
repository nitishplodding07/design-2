"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Shield, Award } from "lucide-react"

export function HeroWithGsap() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Dynamically import gsap only on client side
    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        // Hero animations
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

        tl.from(titleRef.current, {
          y: 100,
          opacity: 0,
          duration: 1.2,
          delay: 0.3,
        })
          .from(
            subtitleRef.current,
            {
              y: 50,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.6",
          )
          .from(
            buttonsRef.current,
            {
              y: 30,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.4",
          )
          .from(
            statsRef.current?.children || [],
            {
              scale: 0,
              opacity: 0,
              duration: 0.6,
              stagger: 0.15,
            },
            "-=0.4",
          )

        // Parallax effect for background
        gsap.to(heroRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: 300,
          ease: "none",
        })
      })
    })
  }, [])

  const stats = [
    { icon: Home, value: "500+", label: "Premium Plots" },
    { icon: Shield, value: "25+", label: "Years of Trust" },
    { icon: Award, value: "100%", label: "Satisfaction" },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div ref={heroRef} className="absolute inset-0 z-0">
        <img src="/luxury-modern-residential-property-society-with-be.jpg" alt="Property Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-5xl mx-auto text-center">
          <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            The Punjab IAS-PCS Officers
            <br />
            <span className="text-blue-300">Cooperative House Building Society Ltd.</span>
            <br />
            <span className="text-4xl md:text-5xl text-blue-200">Mohali</span>
          </h1>

          <p ref={subtitleRef} className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Your Gateway to Premium Living. Exclusive housing society designed for IAS-PCS officers with world-class
            amenities and infrastructure.
          </p>

          <div ref={buttonsRef} className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Button size="lg" className="btn-3d-gradient text-lg px-8 py-6 h-auto">
              Explore Properties
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-blue-900"
            >
              Member Login
            </Button>
          </div>

          {/* Stats Cards */}
          <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <stat.icon className="h-10 w-10 text-blue-300 mx-auto mb-3" />
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

   
    </section>
  )
}
