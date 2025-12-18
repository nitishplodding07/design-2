import { Building2, Mail, Phone, MapPin } from "lucide-react"

export function FooterDesign1() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6" />
              <span className="font-bold text-lg">IASPCS Society</span>
            </div>
            <p className="text-blue-100 text-sm">Premium housing cooperative society for IAS-PCS officers in Mohali</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#login" className="hover:text-white transition-colors">
                  Member Login
                </a>
              </li>
              <li>
                <a href="#feedback" className="hover:text-white transition-colors">
                  Feedback
                </a>
              </li>
              <li>
                <a href="#societies" className="hover:text-white transition-colors">
                  Other Societies
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <a href="#transfer" className="hover:text-white transition-colors">
                  Plot Transfer
                </a>
              </li>
              <li>
                <a href="#exchange" className="hover:text-white transition-colors">
                  Plot Exchange
                </a>
              </li>
              <li>
                <a href="#smartcard" className="hover:text-white transition-colors">
                  Smart Card Info
                </a>
              </li>
              <li>
                <a href="#catering" className="hover:text-white transition-colors">
                  Catering Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-blue-100">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>Mohali, Punjab, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>Contact Society Office</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@iaspcs.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-400/30 pt-8 text-center text-sm text-blue-100">
          <p>
            &copy; 2009-2024 The Punjab IAS-PCS Officers Cooperative House Building Society Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
