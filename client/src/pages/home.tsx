import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Store, Play, Check, Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import { useNavigateWithScroll } from "@/hooks/use-smooth-navigation";
import { useImageModal } from "@/hooks/use-image-modal";
import { ImageModal } from "@/components/ui/image-modal";
import { ClickableImage } from "@/components/ui/clickable-image";
import toprankBottleVideo from "@assets/AQN3NLEGxCcbX452UyYzHlsG8S8IvuVo5gYz3Kyx0ApkduJnvyOAKlMOSChsD6ZlAbIuZkmo8UssMAKz22ked7J6hSGp6kztTMJfrAFH1mLMNw (2)_1756734875351.mp4";
import toprankProductImage from "@assets/tprnk_2bottles_1756827579394.jpg";
import vanishProductImage from "@assets/vnsh_flyer_1756837698677.jpg";
import nafdacLogo from "@assets/nafdac-logo.webp";
import sonLogo from "@assets/son-logo.png";
import premiumQualityLogo from "@assets/premium-quality.jpg";
import ecoFriendlyLogo from "@assets/eco-friendly.jpg";

export default function Home() {
  const navigateAndScroll = useNavigateWithScroll();
  const { isOpen, imageSrc, imageAlt, openModal, closeModal } = useImageModal();

  const handleFindRetailer = () => {
    navigateAndScroll('/contact');
  };

  const handleBecomeDistributor = () => {
    navigateAndScroll('/distributor');
  };

  const handleCallPhone = () => {
    window.location.href = 'tel:+2348131112348';
  };

  const handleSendEmail = () => {
    window.location.href = 'mailto:toprankproducts@gmail.com';
  };

  return (
    <div className="welcome-entrance">
      {/* Hero Section */}
      <section className="min-h-screen soft-gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-20 lg:pb-24">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 lg:items-start min-h-[calc(100vh-8rem)]">
            {/* Hero Content */}
            <div className="fade-in order-1 lg:order-1 flex flex-col justify-center lg:justify-start lg:pt-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight text-center lg:text-left mobile-warm-glow">
                Protect your family from pests — 
                <span className="text-primary">fast, safe, trusted.</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-4 sm:mb-6 max-w-lg leading-relaxed text-center lg:text-left mx-auto lg:mx-0 mobile-gentle-fade">Household insecticides for Nigerian homes.</p>

              <div className="flex justify-center lg:justify-start mb-6 sm:mb-8">
                <Badge variant="secondary" className="bg-primary/10 text-primary px-4 py-2 text-sm sm:text-base mobile-warm-pulse">
                  <Shield className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  NAFDAC & SON Approved
                </Badge>
              </div>

              {/* Desktop Action Buttons and Contact Info - hidden on mobile */}
              <div className="hidden lg:block">
                {/* Action Buttons */}
                <div className="flex flex-col gap-3 mb-6 max-w-sm">
                  <Button 
                    size="lg" 
                    className="hover-scale transition-all duration-300 w-full bg-primary text-primary-foreground hover:bg-primary/90" 
                    onClick={() => window.open('https://wa.me/2348131112348', '_blank')}
                    data-testid="whatsapp-cta-desktop"
                  >
                    <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Message on WhatsApp
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="hover-scale hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-full border-primary text-primary" 
                    onClick={handleFindRetailer}
                    data-testid="find-store-button-desktop"
                  >
                    <Store className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Find a Store
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="flex flex-col gap-3 text-sm sm:text-base text-muted-foreground">
                  <button 
                    onClick={handleCallPhone}
                    className="flex items-center hover:text-primary transition-colors duration-200 cursor-pointer group"
                    data-testid="contact-phone-desktop"
                  >
                    <Phone className="mr-2 h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0 group-hover:animate-bounce" />
                    <span className="break-all">+234 08131112348</span>
                  </button>
                  <button 
                    onClick={handleSendEmail}
                    className="flex items-center hover:text-primary transition-colors duration-200 cursor-pointer group"
                    data-testid="contact-email-desktop"
                  >
                    <Mail className="mr-2 h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0 group-hover:animate-bounce" />
                    <span className="break-all">toprankproducts@gmail.com</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Hero Product Video */}
            <div className="fade-in order-2 lg:order-2 flex flex-col justify-center lg:justify-start">
              <div className="relative">
                {/* Simple video container */}
                <div className="relative">
                  {/* Video container */}
                  <div className="relative p-4 sm:p-6 lg:p-4">
                    <div className="relative mx-auto max-w-xs sm:max-w-sm md:max-w-md">
                      {/* Simple bottle video with clickable image overlay */}
                      <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                        <ClickableImage
                          src={toprankProductImage}
                          alt="Toprank Insecticide spray bottles showcasing effective home protection"
                          className="w-full h-full object-cover rounded-lg"
                          containerClassName="absolute inset-0 z-10 cursor-pointer"
                          onClick={openModal}
                        />
                        <video 
                          src={toprankBottleVideo}
                          autoPlay
                          loop
                          muted
                          playsInline
                          disablePictureInPicture
                          controls={false}
                          className="w-full h-full object-contain pointer-events-none"
                          style={{ 
                            outline: 'none',
                            border: 'none'
                          }}
                          onContextMenu={(e) => e.preventDefault()}
                        />
                        
                        {/* Soft animated "New Look!" badge positioned on video */}
                        <div className="absolute top-3 right-3 z-10 animate-bounce">
                          <Badge className="bg-gradient-to-br from-amber-400 via-orange-400 to-red-400 text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-md transform rotate-6 hover:rotate-3 transition-all duration-700 ease-in-out border border-white/20 backdrop-blur-sm">
                            <span className="drop-shadow-sm">New Look!</span>
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    {/* Simple product info */}
                    <div className="text-center mt-4 sm:mt-6">
                      
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-1 sm:mb-2">Toprank Insecticide</h3>
                      <p className="text-base sm:text-lg text-muted-foreground mb-6">Nigeria's Most Trusted Protection</p>
                      
                      {/* Mobile Action Buttons and Contact Info - hidden on desktop */}
                      <div className="lg:hidden">
                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 mb-6">
                          <Button 
                            size="lg" 
                            className="hover-scale transition-all duration-300 w-full bg-primary text-primary-foreground hover:bg-primary/90" 
                            onClick={() => window.open('https://wa.me/2348131112348', '_blank')}
                            data-testid="whatsapp-cta-mobile"
                          >
                            <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                            Message on WhatsApp
                          </Button>
                          <Button 
                            variant="outline" 
                            size="lg" 
                            className="hover-scale hover:bg-primary hover:text-primary-foreground transition-all duration-300 w-full border-primary text-primary" 
                            onClick={handleFindRetailer}
                            data-testid="find-store-button-mobile"
                          >
                            <Store className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                            Find a Store
                          </Button>
                        </div>

                        {/* Contact Info */}
                        <div className="flex flex-col gap-3 text-sm sm:text-base text-muted-foreground mobile-contact-breathe">
                          <button 
                            onClick={handleCallPhone}
                            className="flex items-center justify-center hover:text-primary transition-colors duration-200 cursor-pointer group"
                            data-testid="contact-phone-mobile"
                          >
                            <Phone className="mr-2 h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0 group-hover:animate-bounce" />
                            <span className="break-all">+234 08131112348</span>
                          </button>
                          <button 
                            onClick={handleSendEmail}
                            className="flex items-center justify-center hover:text-primary transition-colors duration-200 cursor-pointer group"
                            data-testid="contact-email-mobile"
                          >
                            <Mail className="mr-2 h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0 group-hover:animate-bounce" />
                            <span className="break-all">toprankproducts@gmail.com</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>

        {/* Product Video Section */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <Card className="shadow-lg border border-border overflow-hidden">
            <CardContent className="p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">Discover Toprank's Power</h2>
              <p className="text-base sm:text-lg text-muted-foreground text-center mb-6 sm:mb-8">Watch how Toprank protects Nigerian homes from dangerous pests</p>
            </CardContent>

            <div className="aspect-video px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8">
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F387135142132311&show_text=false&width=560&t=0"
                width="100%"
                height="100%"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Toprank Insecticide Demonstration"
                className="rounded-lg"
              />
            </div>
          </Card>
        </div>
      </section>
      {/* Products Preview */}
      <section className="py-16 sm:py-20 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">Defend Your Home & Family</h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4 animate-slide-up">
              Powerful insecticides that Nigerian families rely on to keep their homes safe, clean, and comfortable
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Toprank Product Card */}
            <Card className="shadow-lg border border-border overflow-hidden hover-scale group transition-all duration-500 hover:shadow-2xl fade-in card-interactive">
              <ClickableImage
                src={toprankProductImage}
                alt="Toprank Insecticide spray bottles - Nigeria's trusted home protection"
                className="w-full h-full object-cover"
                containerClassName="h-48 sm:h-52 md:h-56 lg:h-48 group"
                onClick={openModal}
              >
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </ClickableImage>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold">Toprank</h3>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Primary Product
                  </Badge>
                </div>

                <p className="text-muted-foreground mb-4">
                  New generation hi-tech insecticide spray engineered with high quality raw materials to kill all types of insects and eco-friendly. 
                  Available in convenient 300ml and 600ml sizes.
                </p>

                <div className="bg-secondary/50 rounded-lg p-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-primary mr-2" />
                      Kills mosquitoes that carry malaria
                    </div>
                    <div className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-primary mr-2" />
                      Eliminates roaches and ants completely
                    </div>
                    <div className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-primary mr-2" />
                      Safe for Nigerian families
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <Link href="/products/toprank">
                    <Button className="btn-enhanced focus-enhanced" data-testid="toprank-learn-more">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Vanish Product Card */}
            <Card className="shadow-lg border border-border overflow-hidden hover-scale group transition-all duration-500 hover:shadow-2xl fade-in card-interactive">
              <ClickableImage
                src={vanishProductImage}
                alt="Vanish Multi-Insect Killer - eco-friendly insecticide spray for mosquitoes, roaches and insects"
                className="w-full h-full object-cover"
                containerClassName="h-48 sm:h-52 md:h-56 lg:h-48 group"
                onClick={openModal}
              >
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Badge className="absolute top-2 right-2 bg-red-500 text-white font-bold px-2 py-1 text-xs sm:text-sm z-10">
                  NEW!
                </Badge>
              </ClickableImage>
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

                <div className="flex items-center justify-end">
                  <Link href="/products/vanish">
                    <Button variant="secondary" className="bg-accent text-accent-foreground btn-enhanced focus-enhanced" data-testid="vanish-try-now">
                      Try Vanish
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regulatory Compliance Section */}
          <div className="mt-16 mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Quality & Regulatory Assurance</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto">
                Our products are approved and certified by Nigeria's leading regulatory bodies, ensuring the highest standards of safety, quality, and effectiveness for your family.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 group cursor-pointer" data-testid="cert-nafdac-home">
                <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center transition-transform duration-300 overflow-hidden">
                  <img 
                    src={nafdacLogo} 
                    alt="NAFDAC Certification" 
                    className="h-full w-full object-cover transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-2 text-sm">NAFDAC Approved</h4>
                <p className="text-xs text-muted-foreground mb-2">Toprank: A5-1051</p>
                <p className="text-xs text-muted-foreground">Vanish: A10-100846</p>
                <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs mt-2">Verified</Badge>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 group cursor-pointer" data-testid="cert-son-home">
                <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center transition-transform duration-300 overflow-hidden">
                  <img 
                    src={sonLogo} 
                    alt="SON Certification" 
                    className="h-full w-full object-cover transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-2 text-sm">SON Certified</h4>
                <p className="text-xs text-muted-foreground mb-2">Quality Standards</p>
                <p className="text-xs text-muted-foreground">Q/FJBM 009-2013</p>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs mt-2">Certified</Badge>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 group cursor-pointer" data-testid="cert-quality-home">
                <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center transition-transform duration-300 overflow-hidden">
                  <img 
                    src={premiumQualityLogo} 
                    alt="Premium Quality Assurance" 
                    className="h-full w-full object-cover transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-2 text-sm">Premium Quality</h4>
                <p className="text-xs text-muted-foreground mb-2">Hi-Tech Formula</p>
                <p className="text-xs text-muted-foreground">Raw Materials</p>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs mt-2">Assured</Badge>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 group cursor-pointer" data-testid="cert-eco-home">
                <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center transition-transform duration-300 overflow-hidden">
                  <img 
                    src={ecoFriendlyLogo} 
                    alt="Eco-Friendly Certification" 
                    className="h-full w-full object-cover transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-2 text-sm">Eco-Friendly</h4>
                <p className="text-xs text-muted-foreground mb-2">Safe for Families</p>
                <p className="text-xs text-muted-foreground">Nigerian Homes</p>
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 text-xs mt-2">Safe</Badge>
              </Card>
            </div>
            
          </div>

          {/* Where to Buy Section */}
          <div className="mt-12 sm:mt-16 text-center fade-in">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 px-4">Get Toprank for Your Home Today</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              <Card 
                className="p-4 sm:p-6 border border-border card-interactive btn-enhanced focus-enhanced"
                onClick={handleFindRetailer}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFindRetailer();
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Find local retailers"
                data-testid="local-retailers-card"
              >
                <Store className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 mx-auto group-hover:animate-bounce" />
                <h4 className="font-semibold mb-2 text-base sm:text-lg">Local Retailers</h4>
                <p className="text-muted-foreground text-sm sm:text-base">Available at stores near your home</p>
              </Card>
              <Card 
                className="p-4 sm:p-6 border border-border card-interactive btn-enhanced focus-enhanced"
                onClick={handleFindRetailer}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFindRetailer();
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Find bulk family packs"
                data-testid="bulk-packs-card"
              >
                <div className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 mx-auto flex items-center justify-center group-hover:animate-bounce">
                  <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v12z"/>
                  </svg>
                </div>
                <h4 className="font-semibold mb-2 text-base sm:text-lg">Bulk Family Packs</h4>
                <p className="text-muted-foreground text-sm sm:text-base">Save more with larger quantities</p>
              </Card>
              <Card 
                className="p-4 sm:p-6 border border-border card-interactive btn-enhanced focus-enhanced sm:col-span-2 lg:col-span-1"
                onClick={handleFindRetailer}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleFindRetailer();
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Get expert help"
                data-testid="expert-help-card"
              >
                <Phone className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4 mx-auto group-hover:animate-bounce" />
                <h4 className="font-semibold mb-2 text-base sm:text-lg">Expert Help</h4>
                <p className="text-muted-foreground text-sm sm:text-base">Get advice for your home's needs</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Image Modal */}
      <ImageModal
        src={imageSrc}
        alt={imageAlt}
        isOpen={isOpen}
        onClose={closeModal}
      />
    </div>
  );
}
