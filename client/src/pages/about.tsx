import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building, Shield, Award } from "lucide-react";

export default function About() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About C‑SUCCESS MULTISERVICE LTD</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Your trusted partner in professional pest control solutions for Nigerian homes and commercial spaces
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Based in Aba, Abia State, Nigeria, C‑SUCCESS MULTISERVICE LIMITED is committed to 
              providing effective pest control solutions that meet the highest standards of quality and safety.
            </p>
            
            <p className="text-muted-foreground mb-8">
              We partner with international manufacturers to bring world-class insecticide products 
              to the Nigerian market, ensuring homes, offices, and shops have access to reliable, 
              safe, and effective pest control solutions.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1 h-5 w-5" />
                <div>
                  <strong>Nigerian Headquarters</strong><br />
                  <span className="text-muted-foreground">
                    4 Georges Street By Port Harcourt Road<br />
                    Aba, Aba South, Abia, Nigeria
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
                To provide Nigerian homes and commercial spaces with reliable, safe, and effective 
                pest control solutions that protect indoor environments and improve quality of life while 
                maintaining environmental responsibility.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be Nigeria's leading distributor of premium pest control products, 
                recognized for quality, reliability, and exceptional customer service 
                across residential and commercial markets.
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
