"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Download, FileText } from "lucide-react"

const documents = [
  { title: "Smart Card Information Form", icon: FileText },
  { title: "Catering Services Tender", icon: FileText },
  { title: "Official Corrigendum", icon: FileText },
]

export function CtaSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/50">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <Card className="p-8 md:p-12 relative overflow-hidden group scale-in bg-gradient-to-br from-primary via-primary to-secondary text-white border-0 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                <span className="text-sm font-semibold">Join Us Today</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Join Our Community?</h2>
              <p className="text-lg mb-8 text-white/95 leading-relaxed text-pretty">
                Become a member of Punjab's most prestigious housing society for IAS-PCS officers. Experience premium
                living with world-class amenities.
              </p>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold shadow-xl group/btn">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          </Card>

          <Card
            className="p-8 md:p-12 border-2 hover:border-primary/40 transition-all hover:shadow-2xl scale-in bg-white"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-sm font-semibold text-primary">Downloads</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance gradient-text">Important Documents</h2>
            <p className="text-lg mb-8 text-muted-foreground leading-relaxed text-pretty">
              Access all essential documents, forms, and information you need as a member.
            </p>
            <div className="space-y-4">
              {documents.map((doc, index) => (
                <Button
                  key={doc.title}
                  variant="outline"
                  className="w-full justify-between bg-gradient-to-r from-primary/5 to-transparent border-2 hover:border-primary/40 hover:bg-primary/10 transition-all h-auto py-4 px-6 group/doc fade-in-up"
                  size="lg"
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <span className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary group-hover/doc:scale-110 transition-transform">
                      <doc.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-semibold text-base">{doc.title}</span>
                  </span>
                  <Download className="h-5 w-5 text-primary group-hover/doc:translate-y-1 transition-transform" />
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
