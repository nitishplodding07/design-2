"use client"

import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function FooterWithGsap() {
  return (
    <footer className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center">
                <span className="text-blue-900 font-bold text-xl">IAS</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Punjab IAS-PCS</h3>
                <p className="text-sm text-blue-300">Housing Society</p>
              </div>
            </div>
            <p className="text-blue-200 leading-relaxed">
              Premium cooperative housing society exclusively designed for IAS-PCS officers in Mohali.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-blue-200">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Member Login", "Feedback", "Contact Us", "Other Societies"].map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-white hover:text-white transition-colors hover:translate-x-2 inline-block duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-blue-200">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-blue-300">Mohali, Punjab, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-blue-300">+91 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <span className="text-blue-300">info@iaspcshousing.in</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="h-10 w-10 rounded-full bg-blue-800 hover:bg-blue-700 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-300 text-sm">
              © 2025 The Punjab IAS-PCS Officers Cooperative House Building Society Ltd. All rights reserved.
            </p>
           
          </div>
        </div>
      </div>
    </footer>
  )
}
