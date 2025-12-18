"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function CtaWithGsap() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftCardRef = useRef<HTMLDivElement>(null)
  const rightCardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    import("gsap").then(({ gsap }) => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        gsap.from(leftCardRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
          x: -100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        })

        gsap.from(rightCardRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
          x: 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        })
      })
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <img src="/luxury-residential-property-society-aerial-view-wi.jpg" alt="Background" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 to-cyan-700/95"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto px-4">
              Join the exclusive community of IAS-PCS officers and secure your dream home today
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Become a Member Card */}
            <div
              ref={leftCardRef}
              className="bg-white rounded-3xl p-8 md:p-10 hover:scale-105 transition-all duration-500 hover:shadow-2xl group"
            >
              <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                <ArrowRight className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">Become a Member</h3>
              <p className="text-base md:text-lg text-blue-600 mb-8 leading-relaxed">
                Start your journey with us. Apply for membership and get access to premium plots in our exclusive
                society.
              </p>

              <Button size="lg" className="btn-3d-gradient w-full text-base md:text-lg h-12 md:h-14">
                Apply for Membership
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Download Documents Card */}
            <div
              ref={rightCardRef}
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-3xl p-8 md:p-10 hover:scale-105 transition-all duration-500 hover:bg-white/20 group"
            >
              <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-white flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                <Download className="h-7 w-7 md:h-8 md:w-8 text-blue-600" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Download Documents</h3>
              <p className="text-base md:text-lg text-blue-100 mb-8 leading-relaxed">
                Access all important documents, forms, and information related to society membership and services.
              </p>

              <Button
                size="lg"
                className="w-full text-base md:text-lg h-12 md:h-14 bg-white text-blue-900 hover:bg-blue-50"
              >
                View Documents
                <Download className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
