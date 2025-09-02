import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building, Shield, Award } from "lucide-react";

export default function About() {
  return (
    <div className="py-16 sm:py-20 lg:py-24 page-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 fade-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 px-4">C‑SUCCESS MULTISERVICE LTD</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4 animate-slide-up">
            Trademark owners and sole global marketers of TOPRANK INSECTICIDE and VANISH INSECTICIDE products. Bringing hi-tech pest protection to Nigerian homes.
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center mb-16 sm:mb-20 lg:mb-24">
          <div className="order-2 lg:order-1">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6">Hi-Tech Insecticide Innovation</h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              We are the trademark owners and exclusive global marketers of TOPRANK and VANISH insecticides. 
              From our headquarters in Aba, Abia State, we bring Nigerian families new generation hi-tech pest control solutions.
            </p>
            
            <p className="text-muted-foreground mb-8">
              Our products are engineered with high quality raw materials to kill all types of insects while remaining eco-friendly. 
              Available nationwide in convenient 300ml and 600ml sizes through authorized retailers.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1 h-5 w-5" />
                <div>
                  <strong>Company Headquarters</strong><br />
                  <span className="text-muted-foreground">
                    4 Georges Street<br />
                    Aba, Abia State, Nigeria<br />
                    (With branches in other locations)
                  </span>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Building className="text-primary mt-1 h-5 w-5" />
                <div>
                  <strong>Manufacturing Partner</strong><br />
                  <span className="text-muted-foreground">
                    FUJIAN BENMA DAILYCHEMICALS LTD<br />
                    Luoshan Town, Jinjiang City, Fujian Province, China
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern agricultural chemical facility and quality control laboratory" 
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-muted-foreground">
                To give every Nigerian family the power to protect their home from dangerous insects. 
                We believe your family deserves to sleep peacefully, eat safely, and live comfortably 
                without fear of disease-carrying pests.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the name every Nigerian family trusts when they need real protection. 
                When insects threaten your home, you should think of us first—because we deliver 
                results that keep your family safe and your home comfortable.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Certifications & Approvals */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Certifications & Approvals</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center p-6">
              <Shield className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h4 className="font-semibold mb-2">NAFDAC</h4>
              <Badge variant="secondary" className="bg-green-100 text-green-800">Approved</Badge>
            </Card>
            
            <Card className="text-center p-6">
              <Award className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h4 className="font-semibold mb-2">SON</h4>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">Certified</Badge>
            </Card>
            
            <Card className="text-center p-6">
              <div className="h-12 w-12 text-primary mb-4 mx-auto flex items-center justify-center">
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Quality Assurance</h4>
              <Badge variant="secondary">ISO Standards</Badge>
            </Card>
            
            <Card className="text-center p-6">
              <div className="h-12 w-12 text-primary mb-4 mx-auto flex items-center justify-center">
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Environmental</h4>
              <Badge variant="secondary">Safety Compliant</Badge>
            </Card>
          </div>

          {/* Detailed Regulatory Information */}
          <Card className="bg-secondary/30">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6">Regulatory Compliance Details</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4">Product Certifications</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Toprank Certificate:</span>
                      <span className="font-medium">WP20150026</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quality Standard:</span>
                      <span className="font-medium">Q/FJBM 009-2013</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Registration Status:</span>
                      <span className="font-medium text-green-600">Active</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Compliance Standards</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• NAFDAC regulatory compliance</li>
                    <li>• SON quality certification</li>
                    <li>• International safety standards</li>
                    <li>• Environmental impact assessment</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Company Values */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-3">Quality & Safety</h3>
              <p className="text-muted-foreground text-sm">
                We prioritize product quality and user safety in everything we do, 
                ensuring our products meet the highest standards.
              </p>
            </Card>
            
            <Card className="p-6">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-3">Trust & Reliability</h3>
              <p className="text-muted-foreground text-sm">
                Building lasting relationships through consistent performance and 
                reliable solutions that our customers can depend on.
              </p>
            </Card>
            
            <Card className="p-6">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="h-8 w-8 text-primary flex items-center justify-center">
                  <svg fill="currentColor" viewBox="0 0 24 24" className="h-8 w-8">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-semibold mb-3">Innovation</h3>
              <p className="text-muted-foreground text-sm">
                Continuously improving our products and services to meet evolving 
                pest control challenges in the Nigerian market.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
