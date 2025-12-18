"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Award, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-luxury-residential-property-society-with-be.jpg"
          alt="Punjab IAS-PCS Housing Society Properties"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-secondary/70" />
        {/* Animated overlay pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="inline-block mb-6 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/30 shadow-lg float-animation">
            <span className="text-sm text-white font-semibold">Est. 2009 • Mohali, Punjab</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance fade-in-up">
            The Punjab IAS-PCS Officers Cooperative House Building Society Ltd.
          </h1>

          <p
            className="text-lg md:text-xl text-white/95 mb-8 leading-relaxed text-pretty max-w-2xl fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Premium housing solutions designed exclusively for IAS-PCS officers. Experience quality living with modern
            amenities in the heart of Mohali.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" className="btn-3d border-0 text-white font-semibold text-base group">
              Explore Properties
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-primary transition-all text-base font-semibold shadow-lg bg-white/10 backdrop-blur-sm"
            >
              View Member Services
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-xl scale-in" style={{ animationDelay: "0.6s" }}>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <Home className="h-6 w-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-xs text-white/80">Properties</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <Users className="h-6 w-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">1000+</div>
              <div className="text-xs text-white/80">Members</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all cursor-pointer">
              <Award className="h-6 w-6 text-white mb-2" />
              <div className="text-2xl font-bold text-white">15+</div>
              <div className="text-xs text-white/80">Years</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
