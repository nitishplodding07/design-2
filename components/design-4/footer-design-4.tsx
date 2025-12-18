import { Building2, Facebook, Twitter, Linkedin, Mail } from "lucide-react"

export function FooterDesign4() {
  return (
    <footer className="bg-white border-t-4 border-primary">
      <div className="container px-4 py-16">
        <div className="grid md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="h-10 w-10 text-primary" />
              <div>
                <div className="text-2xl font-bold text-primary">IASPCS</div>
                <div className="text-sm text-muted-foreground">Housing Society</div>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The Punjab IAS-PCS Officers Cooperative House Building Society Ltd., Mohali - Building trust and
              communities since 2009.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-primary text-lg mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Member Login
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Feedback
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-primary text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Plot Transfer
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Plot Exchange
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Smart Card
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Catering
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-bold text-primary text-lg mb-6">Contact</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>Mohali, Punjab, India</li>
              <li>info@iaspcs.in</li>
              <li>+91 XXX XXX XXXX</li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            &copy; 2009-2024 The Punjab IAS-PCS Officers Cooperative House Building Society Ltd. All rights reserved.
          </p>
          <p>Website Designed by IASPCS Housing Society</p>
        </div>
      </div>
    </footer>
  )
}
