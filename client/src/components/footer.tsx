import { Link } from "wouter";
import { Shield, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg">
                CS
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">C‑SUCCESS MULTISERVICE LTD</span>
                <span className="text-sm text-muted-foreground">Quality Pest Control Solutions</span>
              </div>
            </div>

            <p className="text-muted-foreground mb-6 max-w-md">
              Professional insecticide solutions for Nigerian homes and commercial spaces. 
              NAFDAC and SON approved products you can trust.
            </p>

            {/* Regulatory Information */}
            <div className="bg-secondary/50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 text-sm flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Regulatory Information
              </h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div><strong>Certificate:</strong> WP20150026</div>
                <div><strong>Standard:</strong> Q/FJBM 009-2013</div>
                <div><strong>Manufacturer:</strong> FUJIAN BENMA DAILYCHEMICALS LTD</div>
                <div><strong>Approvals:</strong> NAFDAC AND SON Approved</div>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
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
            <h4 className="font-semibold mb-4">Contact & Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +234 08131112348
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +234 09096022577
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                toprankproducts@gmail.com
              </li>
              <li className="flex items-start pt-2">
                <MapPin className="h-4 w-4 mr-2 mt-0.5" />
                <span>
                  4 Georges Street By Port Harcourt Road<br />
                  Aba, Aba South, Abia, Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground mb-4 md:mb-0">
              © 2024 C‑SUCCESS MULTISERVICE LTD. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
