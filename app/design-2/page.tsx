import { HeroDesign2 } from "@/components/design-2/hero-design-2"
import { ServicesDesign2 } from "@/components/design-2/services-design-2"
import { FooterDesign2 } from "@/components/design-2/footer-design-2"
import { Button } from "@/components/ui/button"

export default function Design2() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-primary text-white py-4 sticky top-0 z-50 shadow-lg">
        <div className="container px-4 flex items-center justify-between">
          <div className="text-xl font-bold">IASPCS Society</div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="hover:text-blue-200 transition-colors">
              Home
            </a>
            <a href="#" className="hover:text-blue-200 transition-colors">
              Member Login
            </a>
            <a href="#" className="hover:text-blue-200 transition-colors">
              Feedback
            </a>
            <a href="#" className="hover:text-blue-200 transition-colors">
              Contact Us
            </a>
            <Button variant="secondary" size="sm">
              Other Societies
            </Button>
          </div>
        </div>
      </nav>

      <HeroDesign2 />
      <ServicesDesign2 />
      <FooterDesign2 />
    </main>
  )
}
