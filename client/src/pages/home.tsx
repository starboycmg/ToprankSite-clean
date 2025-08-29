import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Store, Play, Check, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
        <div className="container mx-auto px-4 lg:px-6 pt-16 pb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="fade-in">
              <Badge variant="secondary" className="bg-primary/10 text-primary px-3 py-1 mb-6">
                <Shield className="mr-2 h-4 w-4" />
                NAFDAC & SON Approved
              </Badge>

              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Protect Your
                <span className="text-primary"> Nigerian Home</span><br />
                with Toprank
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                Keep your family safe from dangerous insects. Toprank delivers powerful, 
                reliable protection that Nigerian families trust every day.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="hover-scale" data-testid="find-retailer-cta">
                  <Store className="mr-2 h-5 w-5" />
                  Find a Retailer
                </Button>
                <Button variant="outline" size="lg" className="hover-scale" data-testid="watch-demo-button">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Phone className="mr-2 h-4 w-4 text-primary" />
                  +234 08131112348
                </div>
                <div className="flex items-center">
                  <Mail className="mr-2 h-4 w-4 text-primary" />
                  toprankproducts@gmail.com
                </div>
              </div>
            </div>

            {/* Hero Product */}
            <div className="fade-in">
              <div className="relative">
                <Card className="shadow-lg border border-border">
                  <CardContent className="p-8">
                    <img 
                      src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                      alt="Toprank insecticide bottle in professional studio setting" 
                      className="w-full h-80 object-cover rounded-xl mb-6"
                    />
                    <div className="text-center">
                      <h3 className="text-xl font-semibold mb-2">Toprank Professional</h3>
                      <p className="text-muted-foreground mb-4">Certificate: WP20150026</p>
                      <p className="text-2xl font-bold text-primary">From ₦2,500</p>
                    </div>
                  </CardContent>
                </Card>

                <Badge className="absolute -top-4 -right-4 bg-accent text-accent-foreground">
                  NEW: Vanish
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Product Video Section */}
        <div className="container mx-auto px-4 lg:px-6 pb-16">
          <Card className="shadow-lg border border-border overflow-hidden">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-4 text-center">See Toprank in Action</h2>
              <p className="text-muted-foreground text-center mb-6">Professional demonstration of Toprank effectiveness</p>
            </CardContent>

            <div className="aspect-video bg-secondary/50 flex items-center justify-center">
              <div className="text-center">
                <Play className="h-16 w-16 text-primary mb-4 mx-auto" />
                <p className="text-muted-foreground">Facebook Video Embed</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Placeholder for client-provided Facebook video
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Defend Your Home & Family</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful insecticides that Nigerian families rely on to keep their homes safe, clean, and comfortable
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Toprank Product Card */}
            <Card className="shadow-lg border border-border overflow-hidden hover-scale">
              <img 
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Agricultural field treatment with Toprank insecticide showing crop protection" 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold">Toprank</h3>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Primary Product
                  </Badge>
                </div>

                <p className="text-muted-foreground mb-4">
                  Nigeria's most trusted home protection. Toprank eliminates mosquitoes, roaches, ants, 
                  and other dangerous pests that threaten your family's health and peace of mind.
                </p>

                <div className="bg-secondary/50 rounded-lg p-4 mb-4">
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div><strong>Certificate:</strong> WP20150026</div>
                    <div><strong>Standard:</strong> Q/FJBM 009-2013</div>
                    <div><strong>Item:</strong> TR001</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">From ₦2,500</p>
                    <p className="text-sm text-muted-foreground">Multiple sizes available</p>
                  </div>
                  <Link href="/products/toprank">
                    <Button className="hover-scale" data-testid="toprank-learn-more">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Vanish Product Card */}
            <Card className="shadow-lg border border-border overflow-hidden hover-scale">
              <img 
                src="https://images.unsplash.com/photo-1595147389795-37094173bfd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Modern home pest control application with Vanish insecticide spray" 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold">Vanish</h3>
                  <Badge className="bg-accent/20 text-accent-foreground">
                    New Product
                  </Badge>
                </div>

                <p className="text-muted-foreground mb-4">
                  The next generation of home protection. Vanish delivers faster action against stubborn pests, 
                  giving your family the superior protection every Nigerian home deserves.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm">
                    <Check className="h-4 w-4 text-primary mr-2" />
                    Kills pests faster than ever
                  </div>
                  <div className="flex items-center text-sm">
                    <Check className="h-4 w-4 text-primary mr-2" />
                    Safe for family homes
                  </div>
                  <div className="flex items-center text-sm">
                    <Check className="h-4 w-4 text-primary mr-2" />
                    Long-lasting protection
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">From ₦3,200</p>
                    <p className="text-sm text-muted-foreground">Launch pricing</p>
                  </div>
                  <Link href="/products/vanish">
                    <Button variant="secondary" className="bg-accent text-accent-foreground hover-scale" data-testid="vanish-try-now">
                      Try Vanish
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Where to Buy Section */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8">Get Toprank for Your Home Today</h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 border border-border">
                <Store className="h-12 w-12 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Local Retailers</h4>
                <p className="text-muted-foreground text-sm">Available at stores near your home</p>
              </Card>
              <Card className="p-6 border border-border">
                <div className="h-12 w-12 text-primary mb-4 mx-auto flex items-center justify-center">
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v12z"/>
                  </svg>
                </div>
                <h4 className="font-semibold mb-2">Bulk Family Packs</h4>
                <p className="text-muted-foreground text-sm">Save more with larger quantities</p>
              </Card>
              <Card className="p-6 border border-border">
                <Phone className="h-12 w-12 text-primary mb-4 mx-auto" />
                <h4 className="font-semibold mb-2">Expert Help</h4>
                <p className="text-muted-foreground text-sm">Get advice for your home's needs</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
