import { Link } from "wouter";
import { Shield, MapPin, Phone, Mail } from "lucide-react";
import nafdacLogo from "@assets/nafdac-logo.webp";
import sonLogo from "@assets/son-logo.png";
import premiumQualityLogo from "@assets/premium-quality.jpg";
import ecoFriendlyLogo from "@assets/eco-friendly.jpg";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 sm:py-14 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10 lg:mb-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm sm:text-lg">
                CS
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm sm:text-base">C‑SUCCESS MULTISERVICE LTD</span>
                <span className="text-xs sm:text-sm text-muted-foreground">Protecting Nigerian Homes</span>
              </div>
            </div>

            <p className="text-muted-foreground mb-4 sm:mb-6 max-w-md text-sm sm:text-base leading-relaxed">
              Keeping Nigerian families safe from dangerous insects. 
              NAFDAC and SON approved protection your home deserves.
            </p>

            {/* Regulatory Information */}
            <div className="bg-secondary/50 rounded-lg p-3 sm:p-4">
              <h4 className="font-semibold mb-2 text-xs sm:text-sm flex items-center">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Regulatory Information
              </h4>
              <div className="text-[10px] sm:text-xs text-muted-foreground space-y-1">
                <div><strong>NAFDAC No.:</strong> Toprank A5-1051, Vanish A10-100846</div>
                <div><strong>Certificate:</strong> WP20150026</div>
                <div><strong>Standard:</strong> Q/FJBM 009-2013</div>
                <div><strong>Manufacturer:</strong> FUJIAN BENMA DAILYCHEMICALS LTD</div>
                <div><strong>Approvals:</strong> NAFDAC AND SON Approved</div>
              </div>
              
              {/* Certification Logos */}
              <div className="flex items-center justify-start gap-2 mt-3">
                <div className="h-8 w-8 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center overflow-hidden">
                  <img src={nafdacLogo} alt="NAFDAC" className="h-full w-full object-cover" />
                </div>
                <div className="h-8 w-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center overflow-hidden">
                  <img src={sonLogo} alt="SON" className="h-full w-full object-cover" />
                </div>
                <div className="h-8 w-8 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center overflow-hidden">
                  <img src={premiumQualityLogo} alt="Quality" className="h-full w-full object-cover" />
                </div>
                <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center overflow-hidden">
                  <img src={ecoFriendlyLogo} alt="Eco-Friendly" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Products</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <Link href="/products/toprank" className="hover:text-primary transition-colors">
                  Toprank Insecticide
                </Link>
              </li>
              <li>
                <Link href="/products/vanish" className="hover:text-primary transition-colors">
                  Vanish (New)
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary transition-colors">
                  Product Catalog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact & Support</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
              <li>
                <button 
                  onClick={() => window.location.href = 'tel:+2348131112348'}
                  className="flex items-center hover:text-primary transition-colors cursor-pointer group"
                >
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0 group-hover:animate-bounce" />
                  <span className="break-all">+234 08131112348</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.location.href = 'tel:+2349096022577'}
                  className="flex items-center hover:text-primary transition-colors cursor-pointer group"
                >
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0 group-hover:animate-bounce" />
                  <span className="break-all">+234 09096022577</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => window.location.href = 'mailto:toprankproducts@gmail.com'}
                  className="flex items-center hover:text-primary transition-colors cursor-pointer group"
                >
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0 group-hover:animate-bounce" />
                  <span className="break-all">toprankproducts@gmail.com</span>
                </button>
              </li>
              <li className="flex items-start pt-1 sm:pt-2">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  4 Georges Street By Port Harcourt Road<br />
                  Aba, Aba South, Abia, Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
              © 2024 C‑SUCCESS MULTISERVICE LTD. All rights reserved.
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm">
              <div className="flex space-x-4 sm:space-x-6">
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>Follow us:</span>
                <a 
                  href="https://www.facebook.com/csuccesstoprank" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 text-primary hover:underline font-medium transition-colors"
                >
                  <div className="h-4 w-4 bg-blue-600 rounded flex items-center justify-center">
                    <svg className="h-2.5 w-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </div>
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
