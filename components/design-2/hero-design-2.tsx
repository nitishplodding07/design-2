import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function HeroDesign2() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Split Layout - Image Right */}
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Left */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
              Established 2009
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
              The Punjab IAS-PCS Officers Cooperative House Building Society
            </h1>
            <div className="h-1 w-24 bg-secondary" />
            <p className="text-2xl text-secondary font-semibold">Ltd. Mohali</p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              An exclusive residential community offering premium plots and exceptional living standards for IAS-PCS
              officers and their families.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-lg px-8">
                Member Services
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                View Properties
              </Button>
            </div>
          </div>

          {/* Image Right */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/image.png')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
