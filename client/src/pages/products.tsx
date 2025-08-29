import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Shield } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional insecticide solutions designed for Nigerian residential and commercial spaces
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {/* Toprank Product */}
          <Card className="shadow-lg border border-border overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Agricultural field treatment with Toprank insecticide" 
              className="w-full h-64 object-cover"
            />
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold">Toprank</h2>
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  <Shield className="mr-1 h-3 w-3" />
                  Primary Product
                </Badge>
              </div>

              <p className="text-muted-foreground mb-6">
                Our flagship insecticide with proven effectiveness against a wide range of household pests. 
                Trusted by Nigerian homes, offices, and shops for reliable protection.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Professional-grade formulation
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Wide spectrum pest control
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  NAFDAC & SON approved
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Multiple application methods
                </div>
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2 text-sm">Regulatory Information</h4>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div><strong>Certificate:</strong> WP20150026</div>
                  <div><strong>Standard:</strong> Q/FJBM 009-2013</div>
                  <div><strong>Item Number:</strong> TR001</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-primary">From ₦2,500</p>
                  <p className="text-sm text-muted-foreground">Multiple sizes available</p>
                </div>
                <Link href="/products/toprank">
                  <Button size="lg" className="hover-scale" data-testid="toprank-details">
                    View Details
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Vanish Product */}
          <Card className="shadow-lg border border-border overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1595147389795-37094173bfd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Modern home pest control with Vanish insecticide" 
              className="w-full h-64 object-cover"
            />
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold">Vanish</h2>
                <Badge className="bg-accent/20 text-accent-foreground">
                  New Product
                </Badge>
              </div>

              <p className="text-muted-foreground mb-6">
                Our latest innovation in targeted pest control. Advanced formulation designed 
                for modern challenges in homes, offices, and commercial spaces.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Enhanced targeting formula
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Reduced environmental impact
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Quick-action formulation
                </div>
                <div className="flex items-center text-sm">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Easy application system
                </div>
              </div>

              <div className="bg-accent/5 rounded-lg p-4 mb-6 border border-accent/20">
                <h4 className="font-semibold mb-2 text-sm text-accent-foreground">New Product Features</h4>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>• Improved active ingredient concentration</div>
                  <div>• Faster knockdown effect</div>
                  <div>• Extended residual protection</div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-primary">From ₦3,200</p>
                  <p className="text-sm text-muted-foreground">Launch pricing</p>
                </div>
                <Link href="/products/vanish">
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="bg-accent text-accent-foreground hover-scale" 
                    data-testid="vanish-details"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action Section */}
        <div className="text-center bg-secondary/30 rounded-2xl p-12">
          <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our expert team can help you select the right product for your specific needs. 
            Contact us for personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="contact-experts">
                Contact Our Experts
              </Button>
            </Link>
            <Link href="/distributor">
              <Button variant="outline" size="lg" data-testid="become-distributor">
                Become a Distributor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
