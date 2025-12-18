"use client";

import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* Background with property image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/elegant-housing-society-entrance-with-modern-arc.jpg"
          alt="Housing Society"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0  to-secondary/95" />
      </div>

      <div className="container px-4 md:px-6 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2 fade-in-up">
            <div className="flex items-center gap-3 mb-6 group cursor-pointer">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-tight text-white">
                  Punjab IAS-PCS
                </span>
                <span className="text-sm text-white/80 leading-tight">
                  Housing Society
                </span>
              </div>
            </div>
            <p className="text-white/90 leading-relaxed max-w-md mb-6 text-pretty">
              The Punjab IAS-PCS Officers Cooperative House Building Society
              Ltd. provides premium housing solutions for IAS-PCS officers in
              Mohali.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all hover:scale-110"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all hover:scale-110"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>
            <h3 className="font-bold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-white/80">
              <li>
                <a
                  href="#"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Member Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Properties
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Other Societies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Member Login
                </a>
              </li>
            </ul>
          </div>

          <div className="fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-bold text-lg mb-6 text-white">
              Contact Information
            </h3>
            <ul className="space-y-4 text-white/80">
              <li className="flex items-start gap-3 group cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 border border-white/20 group-hover:bg-white/20 transition-all shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm leading-relaxed pt-2">
                  Mohali, Punjab, India
                </span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 border border-white/20 group-hover:bg-white/20 transition-all shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm">+91 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 border border-white/20 group-hover:bg-white/20 transition-all shrink-0">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm">info@iaspcshousing.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t border-white/20 pt-8 text-center fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <p className="text-sm text-white/80">
            © {new Date().getFullYear()} The Punjab IAS-PCS Officers Cooperative
            House Building Society Ltd. All rights reserved. | Website Designed
            by IASPCS Housing Society
          </p>
        </div>
      </div>
    </footer>
  );
}
