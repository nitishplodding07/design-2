import { Button } from "@/components/ui/button"

export function HeroDesign4() {
  return (
    <section className="relative min-h-screen">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('/images/image.png')",
          }}
        />
        <div className="absolute inset-0 bg-white/90" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
      </div>

      {/* Content */}
      <div className="relative container px-4 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <div className="bg-primary text-white px-6 py-2 rounded-r-full font-semibold text-sm">Est. 2009</div>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="text-primary">The Punjab</span>
                <br />
                <span className="text-secondary">IAS-PCS Officers</span>
                <br />
                <span className="text-primary">Cooperative House</span>
                <br />
                <span className="text-secondary">Building Society Ltd.</span>
              </h1>
              <div className="flex items-center gap-4">
                <div className="h-0.5 w-16 bg-primary" />
                <span className="text-2xl font-semibold text-primary">Mohali</span>
              </div>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Experience premium living in an exclusive community designed for excellence. Join hundreds of officers who
              call IASPCS their home.
            </p>

            <div className="flex gap-4">
              <Button size="lg" className="text-lg px-10 py-6">
                Explore Membership
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-10 py-6 bg-transparent">
                View Services
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white p-8 rounded-3xl shadow-2xl border-4 border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-6">Quick Access</h3>
              <div className="space-y-4">
                {[
                  "Members Interested in Transferring the Plots (Selling Plots)",
                  "Members Interested in Exchange the Plots",
                  "View/Download the Smart Card Information form for Club",
                  "View/Download Tender for Catering Services",
                  "CORRIGENDUM",
                ].map((item, index) => (
                  <button
                    key={index}
                    className="w-full text-left p-4 rounded-xl border-2 border-primary/10 hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-primary group-hover:text-secondary transition-colors">
                        {item}
                      </span>
                      <span className="text-primary">→</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
