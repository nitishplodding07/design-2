"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Home, Users, FileText, Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function AnimatedHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Add scroll effect
    const handleScroll = () => {
      if (headerRef.current) {
        if (window.scrollY > 50) {
          headerRef.current.classList.add("header-scrolled")
        } else {
          headerRef.current.classList.remove("header-scrolled")
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home", icon: Home },
    { name: "Member Login", href: "#login", icon: Users },
    { name: "Feedback", href: "#feedback", icon: FileText },
    { name: "Contact Us", href: "#contact", icon: Phone },
    { name: "Other Societies", href: "#societies", icon: FileText },
  ]

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 transition-all duration-300"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">IAS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900 leading-tight">Punjab IAS-PCS Officers</h1>
              <p className="text-xs text-blue-600">Cooperative Housing Society</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="nav-link-animated group">
                <span className="flex items-center gap-2 text-blue-900 font-medium hover:text-blue-600 transition-colors">
                  <link.icon className="h-4 w-4" />
                  {link.name}
                </span>
                <span className="nav-underline"></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <Button className="hidden lg:flex btn-3d-gradient">Get Started</Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-blue-100 pt-4">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-2 text-blue-900 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <link.icon className="h-4 w-4" />
                  {link.name}
                </Link>
              ))}
              <Button className="btn-3d-gradient mt-2">Get Started</Button>
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav-link-animated {
          position: relative;
          display: inline-block;
          padding-bottom: 4px;
        }

        .nav-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          transform: translateX(-50%);
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 2px;
        }

        .nav-link-animated:hover .nav-underline {
          width: 100%;
        }

        .header-scrolled {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </header>
  )
}
