import { HeroDesign4 } from "@/components/design-4/hero-design-4"
import { FooterDesign4 } from "@/components/design-4/footer-design-4"
import { Button } from "@/components/ui/button"

export default function Design4() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">IASPCS</div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Home
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Member Login
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Feedback
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Contact Us
              </a>
              <Button variant="default" size="sm">
                Other Societies
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <HeroDesign4 />
      <FooterDesign4 />
    </main>
  )
}
