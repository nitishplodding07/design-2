import { HeroDesign3 } from "@/components/design-3/hero-design-3"
import { ServicesDesign3 } from "@/components/design-3/services-design-3"
import { FooterDesign3 } from "@/components/design-3/footer-design-3"

export default function Design3() {
  return (
    <main className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2">
        <div className="container px-4 flex justify-between items-center text-sm">
          <span>Welcome to IASPCS Housing Society</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-200">
              Member Login
            </a>
            <span>|</span>
            <a href="#" className="hover:text-blue-200">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-primary">IASPCS</div>
            <div className="flex gap-8">
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Home
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Feedback
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Contact Us
              </a>
              <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                Other Societies
              </a>
            </div>
          </div>
        </div>
      </nav>

      <HeroDesign3 />
      <ServicesDesign3 />
      <FooterDesign3 />
    </main>
  )
}
