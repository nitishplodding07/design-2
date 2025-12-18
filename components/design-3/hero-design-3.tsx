export function HeroDesign3() {
  return (
    <section className="relative">
      {/* Full Width Image Header */}
      <div className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: "url('/images/image.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-white" />

        {/* Centered Content */}
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto text-white space-y-6">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                The Punjab IAS-PCS Officers Cooperative House Building Society Ltd.
              </h1>
              <div className="h-1 w-32 bg-white mx-auto" />
              <p className="text-3xl font-light">Mohali</p>
              <p className="text-xl text-blue-50 max-w-2xl mx-auto">
                Premium Housing | Exclusive Community | World-Class Amenities
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cards Section */}
      <div className="relative -mt-20 z-10">
        <div className="container px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { number: "500+", label: "Members" },
              { number: "250+", label: "Premium Plots" },
              { number: "15+", label: "Years of Trust" },
            ].map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-xl text-center border-t-4 border-secondary">
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
