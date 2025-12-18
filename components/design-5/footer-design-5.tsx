export function FooterDesign5() {
  return (
    <footer className="bg-white border-t-2 border-primary/20">
      <div className="container px-4 py-12">
        <div className="grid md:grid-cols-4 gap-12 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-primary mb-4">IASPCS Housing Society</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              The Punjab IAS-PCS Officers Cooperative House Building Society Ltd., Mohali
            </p>
            <div className="space-y-2 text-muted-foreground">
              <p>Mohali, Punjab, India</p>
              <p>Email: info@iaspcs.in</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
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
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-primary mb-4">Services</h4>
            <ul className="space-y-2">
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
