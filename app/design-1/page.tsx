import { HeroDesign1 } from "@/components/design-1/hero-design-1"
import { ServicesDesign1 } from "@/components/design-1/services-design-1"
import { FooterDesign1 } from "@/components/design-1/footer-design-1"
import { Button } from "@/components/ui/button"
import { Home, LogIn, MessageSquare, Building } from "lucide-react"

export default function Design1() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b">
        <div className="container px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-primary">IASPCS Society</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
            <Button variant="ghost" size="sm">
              <LogIn className="h-4 w-4 mr-2" />
              Member Login
            </Button>
            <Button variant="ghost" size="sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              Feedback
            </Button>
            <Button variant="ghost" size="sm">
              Other Societies
            </Button>
          </div>
        </div>
      </nav>

      <HeroDesign1 />
      <ServicesDesign1 />
      <FooterDesign1 />
    </main>
  )
}
