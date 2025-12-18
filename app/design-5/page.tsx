import { HeroDesign5 } from "@/components/design-5/hero-design-5"
import { FooterDesign5 } from "@/components/design-5/footer-design-5"
import { Menu } from "lucide-react"

export default function Design5() {
  return (
    <main className="min-h-screen">
      {/* Clean Top Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              <div className="text-2xl font-bold text-primary">IASPCS</div>
              <div className="hidden lg:flex items-center gap-8">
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
                <a href="#" className="text-primary hover:text-secondary transition-colors font-medium">
                  Other Societies
                </a>
              </div>
            </div>
            <button className="lg:hidden text-primary">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      <HeroDesign5 />
      <FooterDesign5 />
    </main>
  )
}
