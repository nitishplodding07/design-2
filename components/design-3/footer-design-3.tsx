export function FooterDesign3() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: "url('/property-landscape-pattern.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary" />

      <div className="relative text-white py-16">
        <div className="container px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold mb-4">IASPCS Society</h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                The Punjab IAS-PCS Officers Cooperative House Building Society Ltd., Mohali
              </p>
              <p className="text-blue-100 text-sm">Building dreams and creating communities since 2009</p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 border-b border-white/20 pb-2">Quick Links</h4>
              <ul className="space-y-2 text-blue-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Member Login
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Feedback
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4 border-b border-white/20 pb-2">Services</h4>
              <ul className="space-y-2 text-blue-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Plot Transfer
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Plot Exchange
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Club Membership
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Notices
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-100 text-sm">
            <p>&copy; 2009-2024 IASPCS Housing Society. All rights reserved.</p>
            <p>Website Designed by IASPCS Housing Society</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
