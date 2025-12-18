"use client"

import { Building2, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const navItems = [
    { label: "Home", href: "#" },
    { label: "Member Services", href: "#services" },
    { label: "Properties", href: "#properties" },
    { label: "Contact Us", href: "#contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg transform transition-transform group-hover:scale-110 group-hover:rotate-3">
            <Building2 className="h-7 w-7 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-foreground leading-tight gradient-text">Punjab IAS-PCS</span>
            <span className="text-xs text-muted-foreground leading-tight">Housing Society</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="hidden md:inline-flex border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all bg-transparent"
          >
            Member Login
          </Button>
          <Button className="hidden md:inline-flex btn-3d border-0 text-white font-semibold">Contact Us</Button>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item, index) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-3 border-b border-border fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {item.label}
                  </a>
                ))}
                <Button
                  variant="outline"
                  className="mt-4 w-full border-2 border-primary/20 hover:border-primary/40 bg-transparent"
                >
                  Member Login
                </Button>
                <Button className="w-full btn-3d border-0 text-white font-semibold">Contact Us</Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
