import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Shield } from "lucide-react";
import { Link } from "wouter";
import { useImageModal } from "@/hooks/use-image-modal";
import { ImageModal } from "@/components/ui/image-modal";
import { ClickableImage } from "@/components/ui/clickable-image";
import toprankProductImage from "@assets/tprnk_2bottles_1756827579394.jpg";
import vanishProductImage from "@assets/vnsh_flyer_1756837698677.jpg";

export default function Products() {
  const { isOpen, imageSrc, imageAlt, openModal, closeModal } = useImageModal();

  return (
    <div className="py-16 sm:py-20 lg:py-24 page-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 fade-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Powerful Home Protection</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 animate-slide-up">
            The insecticides Nigerian families trust to eliminate dangerous pests and keep their homes safe
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16">
          {/* Toprank Product */}
          <Card className="shadow-lg border border-border overflow-hidden hover-scale group transition-all duration-500 hover:shadow-2xl fade-in card-interactive">
            <ClickableImage
              src={toprankProductImage}
              alt="Toprank Insecticide spray bottles - Nigeria's trusted home protection"
              className="w-full h-full object-cover"
              containerClassName="h-64 sm:h-72 md:h-80 lg:h-64 group img-bg-light"
              onClick={openModal}
            />
            <CardContent className="p-4 sm:p-6 lg:p-8 flex flex-col h-full">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 sm:gap-4">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Toprank</h2>
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs sm:text-sm w-fit">
                  <Shield className="mr-1 h-3 w-3" />
                  Primary Product
                </Badge>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                Hi-tech insecticide spray engineered with high quality raw materials. Kills all types of insects while being eco-friendly.
                Available in convenient 300ml and 600ml sizes from authorized retailers.
              </p>

              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Kills mosquitoes that carry malaria
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Eliminates roaches and ants completely
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Safe for Nigerian families
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Works in any room of your home
                </div>
              </div>

              <div className="bg-secondary/50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                <h4 className="font-semibold mb-2 text-xs sm:text-sm">Regulatory Information</h4>
                <div className="text-[10px] sm:text-xs text-muted-foreground space-y-1">
                  <div><strong>NAFDAC No.:</strong> A5-1051</div>
                  <div><strong>Certificate:</strong> WP20150026</div>
                  <div><strong>Standard:</strong> Q/FJBM 009-2013</div>
                  <div><strong>Item Number:</strong> TR001</div>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-end">
                <Link href="/products/toprank">
                  <Button size="lg" className="btn-enhanced focus-enhanced" data-testid="toprank-details">
                    View Details
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Vanish Product */}
          <Card className="shadow-lg border border-border overflow-hidden hover-scale group transition-all duration-500 hover:shadow-2xl card-interactive">
            <ClickableImage
              src={vanishProductImage}
              alt="Vanish Multi-Insect Killer - eco-friendly insecticide spray for mosquitoes, roaches and insects"
              className="w-full h-full object-cover"
              containerClassName="h-64 sm:h-72 md:h-80 lg:h-64 group img-bg-light"
              onClick={openModal}
            >
              <Badge className="absolute top-4 right-4 bg-red-500 text-white font-bold px-3 py-2 text-sm z-10">
                NEW!
              </Badge>
            </ClickableImage>
            <CardContent className="p-4 sm:p-6 lg:p-8 flex flex-col h-full">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 sm:gap-4">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Vanish</h2>
                <Badge className="bg-accent/20 text-accent-foreground dark:text-accent text-xs sm:text-sm w-fit">
                  New Product
                </Badge>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                The future of home protection is here. Vanish delivers faster, stronger action against stubborn pests 
                that refuse to leave your home. Perfect for Nigerian families who demand the best.
              </p>

              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Enhanced targeting formula
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Reduced environmental impact
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Quick-action formulation
                </div>
                <div className="flex items-center text-xs sm:text-sm">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 text-primary mr-2 flex-shrink-0" />
                  Easy application system
                </div>
              </div>

              <div className="bg-accent/5 rounded-lg p-4 mb-6 border border-accent/20">
                <h4 className="font-semibold mb-2 text-sm text-accent-foreground dark:text-accent">New Product Features</h4>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>• Improved active ingredient concentration</div>
                  <div>• Faster knockdown effect</div>
                  <div>• Extended residual protection</div>
                </div>
              </div>

              <div className="bg-secondary/50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                <h4 className="font-semibold mb-2 text-xs sm:text-sm">Regulatory Information</h4>
                <div className="text-[10px] sm:text-xs text-muted-foreground space-y-1">
                  <div><strong>NAFDAC No.:</strong> A10-100846</div>
                  <div><strong>Status:</strong> Registered</div>
                  <div><strong>Item Number:</strong> VN001</div>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-end">
                <Link href="/products/vanish">
                  <Button 
                    size="lg" 
                    className="btn-enhanced focus-enhanced" 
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
          <h3 className="text-2xl font-bold mb-4">Protect Your Family Today</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Don't let dangerous insects threaten your family's health and peace of mind. 
            Our experts will help you choose the right protection for your home.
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

        {/* Image Modal */}
        <ImageModal
          src={imageSrc}
          alt={imageAlt}
          isOpen={isOpen}
          onClose={closeModal}
        />
      </div>
    </div>
  );
}
