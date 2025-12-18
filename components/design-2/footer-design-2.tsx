export function FooterDesign2() {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary to-secondary text-white py-16">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">IASPCS Society Mohali</h3>
            <p className="text-blue-100 leading-relaxed">
              The Punjab IAS-PCS Officers Cooperative House Building Society Ltd. - Your trusted partner in premium
              residential living.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Navigation</h4>
            <ul className="space-y-3 text-blue-100">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Member Login
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Feedback
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Other Societies
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Member Services</h4>
            <ul className="space-y-3 text-blue-100">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Plot Transfer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Plot Exchange
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Smart Card Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Catering Tender
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  → Notices
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-blue-100">
          <p>
            &copy; 2009-2024 The Punjab IAS-PCS Officers Cooperative House Building Society Ltd. All rights reserved.
          </p>
          <p className="mt-2 text-sm">Website Designed by IASPCS Housing Society</p>
        </div>
      </div>
    </footer>
  )
}
