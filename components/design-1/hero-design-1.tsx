import { Button } from "@/components/ui/button"
import { ArrowRight, Building2 } from "lucide-react"

export function HeroDesign1() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/image.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4">
        <div className="max-w-3xl text-white">
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="h-8 w-8" />
            <span className="text-sm font-semibold tracking-wide uppercase">Premium Housing Society</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Punjab IAS-PCS Officers Cooperative House Building Society Ltd.
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-blue-50">Mohali</p>
          <p className="text-lg mb-8 text-blue-100 max-w-2xl">
            Exclusive residential community designed for IAS-PCS officers, offering premium plots and world-class
            amenities in the heart of Mohali.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Become a Member
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-white/10 border-white text-white hover:bg-white hover:text-primary"
            >
              Explore Properties
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
