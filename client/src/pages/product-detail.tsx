import { useRoute } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Shield, AlertTriangle, Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import { useNavigateWithScroll } from "@/hooks/use-smooth-navigation";
import { useImageModal } from "@/hooks/use-image-modal";
import { ImageModal } from "@/components/ui/image-modal";
import { ClickableImage } from "@/components/ui/clickable-image";
import toprankProductImage from "@assets/tprnk_2bottles_1756827579394.jpg";
import vanishProductImage from "@assets/vnsh_flyer_1756837698677.jpg";
import nafdacLogo from "@assets/nafdac-logo.webp";
import sonLogo from "@assets/son-logo.png";
import premiumQualityLogo from "@assets/premium-quality.jpg";
import ecoFriendlyLogo from "@assets/eco-friendly.jpg";

export default function ProductDetail() {
  const [match, params] = useRoute("/products/:productId");
  const productId = params?.productId;
  const navigateAndScroll = useNavigateWithScroll();
  const { isOpen, imageSrc, imageAlt, openModal, closeModal } = useImageModal();

  const handleFindRetailer = () => {
    navigateAndScroll("/contact");
  };

  if (!match || !productId) {
    return <div>Product not found</div>;
  }

  const isToprank = productId === "toprank";
  const product = isToprank
    ? {
        name: "Toprank",
        tagline: "Nigeria's Most Trusted Home Protector",
        badge: "Family Favorite",
        badgeClass: "bg-primary/10 text-primary",
        image: toprankProductImage,
        description:
          "New generation hi-tech insecticide spray engineered with high quality raw materials to kill all types of insects and eco-friendly. Available in convenient 300ml and 600ml sizes from authorized retailers nationwide.",
        features: [
          "Kills all types of insects effectively",
          "Hi-tech formula with quality raw materials",
          "Eco-friendly insecticide spray",
          "Available in 300ml and 600ml sizes",
          "NAFDAC registered for safety",
          "Engineered for Nigerian homes",
        ],
        certificate: "WP20150026",
        nafdacNumber: "A5-1051",
        standard: "Q/FJBM 009-2013",
        itemNumber: "TR001",
      }
    : {
        name: "Vanish",
        tagline: "The Future of Home Protection",
        badge: "New & Improved",
        badgeClass: "bg-accent/20 text-accent-foreground",
        image: vanishProductImage,
        description:
          "When stubborn pests won't leave your home, Vanish delivers the extra power Nigerian families need. This advanced formula works faster and stronger, giving your family the ultimate protection against the toughest insects.",
        features: [
          "Kills pests faster than regular insecticides",
          "Extra strong against stubborn insects",
          "Starts working in minutes",
          "Simple spray application",
          "Keeps working for weeks",
          "Advanced protection technology",
        ],
        certificate: "Pending Registration",
        nafdacNumber: "A10-100846",
        standard: "Enhanced Formula",
        itemNumber: "VN001",
      };

  return (
    <div className="py-12 page-fade-in">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Product Hero */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="bg-white dark:bg-gray-100 rounded-2xl shadow-lg overflow-hidden hover-scale group transition-all duration-500">
              <ClickableImage
                src={product.image}
                alt={`${product.name} insecticide product - view full image`}
                className="w-full h-full object-cover"
                containerClassName="h-96 group img-bg-light"
                onClick={openModal}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <Badge className={product.badgeClass}>
                <Shield className="mr-1 h-3 w-3" />
                {product.badge}
              </Badge>
            </div>

            <div>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              <p className="text-xl text-muted-foreground">{product.tagline}</p>
            </div>

            <p className="text-lg text-muted-foreground">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="btn-enhanced focus-enhanced"
                onClick={handleFindRetailer}
                data-testid="find-retailer-product"
              >
                Find a Retailer
              </Button>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="btn-enhanced focus-enhanced"
                  data-testid="contact-support"
                >
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="features" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
            <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Product Features</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Usage Instructions</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Application Rate</h4>
                    <p className="text-muted-foreground">
                      {isToprank
                        ? "Ready-to-use spray - no dilution required. Apply directly to affected areas. Use smaller size for small rooms, larger size for bigger spaces or heavy infestations."
                        : "Ready-to-use formulation for targeted indoor application. Spray directly on affected areas where insects are present."}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Application Method</h4>
                    <p className="text-muted-foreground">
                      Apply using spray equipment in well-ventilated areas.
                      Ensure uniform coverage of affected indoor areas. Test on
                      small areas first before full application.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Best Practices</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>• Read all instructions before use</li>
                      <li>• Test on small area first</li>
                      <li>• Store in cool, dry place</li>
                      <li>• Keep away from children and pets</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="safety" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <AlertTriangle className="mr-2 h-6 w-6 text-yellow-500" />
                  Safety Information
                </h3>
                <div className="space-y-6">
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-yellow-800 dark:text-yellow-200">
                      Important Safety Notice
                    </h4>
                    <p className="text-yellow-700 dark:text-yellow-300 text-sm">The insecticide is eco-friendly and engineered with high quality raw materials for safe home use. NAFDAC registered for consumer safety. Always follow label directions.</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Safe Home Usage</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>• Ready-to-use spray formulation</li>
                      <li>• Eco-friendly ingredients safe for homes</li>
                      <li>• Hi-tech engineering ensures quality</li>
                      <li>• Use as directed on product label</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Storage & Handling</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>• Store in cool, dry place away from children</li>
                      <li>• The product is inflammable, keep away from fire or direct sunlight.</li>
                      <li>• Do not spray directly on food surfaces</li>
                      <li>• Available in convenient 300ml and 600ml sizes</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="regulatory" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">
                  Regulatory Information
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4">Product Registration</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>NAFDAC Number:</span>
                        <span className="font-medium text-green-700">
                          {product.nafdacNumber}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Certificate Number:</span>
                        <span className="font-medium">
                          {product.certificate}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quality Standard:</span>
                        <span className="font-medium">{product.standard}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Item Number:</span>
                        <span className="font-medium">
                          {product.itemNumber}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Manufacturer Details</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div>
                        <strong>Manufacturer:</strong> FUJIAN BENMA
                        DAILYCHEMICALS LTD
                      </div>
                      <div>
                        <strong>Address:</strong> 38-40 Xukeng Industrial Zone,
                        Luoshan Town, Jinjiang City, Fujian Province, China
                      </div>
                      <div>
                        <strong>Marketed by:</strong> C‑Success Multi Services
                        LTD.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-primary/5 rounded-lg p-6 border border-primary/20">
                  <h4 className="font-semibold mb-2 text-primary">
                    Approval Status
                  </h4>
                  <div className="flex items-center space-x-4">
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800"
                    >
                      NAFDAC Approved
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 text-blue-800"
                    >
                      SON Certified
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Animated Certifications Section */}
        <div className="mt-16 mb-16">
          <h2 className="text-3xl font-bold text-center mb-4">
            Quality Certifications & Compliance
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Our products meet the highest regulatory standards and quality requirements for Nigerian consumers.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="text-center p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer" data-testid="cert-nafdac">
              <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                <img 
                  src={nafdacLogo} 
                  alt="NAFDAC Certification" 
                  className="h-16 w-16 object-contain group-hover:rotate-3 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold mb-1 text-sm">NAFDAC</h4>
              <p className="text-xs text-muted-foreground mb-2">No. {product.nafdacNumber}</p>
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs animate-pulse">Approved</Badge>
            </Card>

            <Card className="text-center p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer" data-testid="cert-son">
              <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                <img 
                  src={sonLogo} 
                  alt="SON Certification" 
                  className="h-16 w-16 object-contain group-hover:rotate-3 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold mb-1 text-sm">SON</h4>
              <p className="text-xs text-muted-foreground mb-2">Standard Certified</p>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs animate-pulse">Certified</Badge>
            </Card>

            <Card className="text-center p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer" data-testid="cert-quality">
              <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                <img 
                  src={premiumQualityLogo} 
                  alt="Premium Quality Assurance" 
                  className="h-16 w-16 object-contain group-hover:rotate-3 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold mb-1 text-sm">Premium Quality</h4>
              <p className="text-xs text-muted-foreground mb-2">Hi-Tech Formula</p>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs animate-pulse">Assured</Badge>
            </Card>

            <Card className="text-center p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer" data-testid="cert-eco">
              <div className="h-20 w-20 mx-auto mb-4 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                <img 
                  src={ecoFriendlyLogo} 
                  alt="Eco-Friendly Certification" 
                  className="h-16 w-16 object-contain group-hover:rotate-3 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold mb-1 text-sm">Eco-Friendly</h4>
              <p className="text-xs text-muted-foreground mb-2">Safe for Homes</p>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 text-xs animate-pulse">Verified</Badge>
            </Card>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-16 mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Customer Reviews
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500 mr-2">{"★".repeat(5)}</div>
                <span className="font-semibold">Excellent Product</span>
              </div>
              <p className="text-muted-foreground mb-3">
                "Very effective insecticide. Works well on all types of insects
                in our home. The eco-friendly formula gives me peace of mind."
              </p>
              <div className="text-sm text-muted-foreground">
                - Customer Review from{" "}
                <a
                  href="https://www.alafiahub.ng/toprank-insecticide-spray-600ml/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  AlafiaHub Marketplace
                </a>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500 mr-2">{"★".repeat(4)}</div>
                <span className="font-semibold">Good Quality</span>
              </div>
              <p className="text-muted-foreground mb-3">
                “The best part is that it doesn’t even have that harsh,
                offensive smell like some other insecticides.”
              </p>
              <div className="text-sm text-muted-foreground">
                - Verified Customer Review from{" "}
                <a 
                  href="https://www.facebook.com/obiomaobidiegwu/posts/everybody-my-review-is-hereyay-it-is-top-rank-insecticide-or-nothing-it-even-kee/2483310148688342/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline text-[#5a6dd6]"
                >facebook!</a>
              </div>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-secondary/30 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Need More Information?</h3>
            <p className="text-muted-foreground">
              Our customer care team is ready to help with product questions and
              support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer group" data-testid="card-phone-contact">
              <Phone className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
              <h4 className="font-semibold mb-2">Call Us</h4>
              <div className="text-sm space-y-1">
                <a 
                  href="tel:+2348131112348" 
                  className="block text-muted-foreground hover:text-primary hover:underline transition-colors"
                  data-testid="link-phone-primary"
                >
                  +234 08131112348
                </a>
                <a 
                  href="tel:+2349096022577" 
                  className="block text-muted-foreground hover:text-primary hover:underline transition-colors"
                  data-testid="link-phone-secondary"
                >
                  +234 09096022577
                </a>
              </div>
            </Card>

            <Card 
              className="text-center p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer group" 
              onClick={() => window.location.href = 'mailto:toprankproducts@gmail.com'}
              data-testid="card-email-contact"
            >
              <Mail className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
              <h4 className="font-semibold mb-2">Email Support</h4>
              <a 
                href="mailto:toprankproducts@gmail.com" 
                className="text-sm text-muted-foreground hover:text-primary hover:underline transition-colors"
                data-testid="link-email-support"
                onClick={(e) => e.stopPropagation()}
              >
                toprankproducts@gmail.com
              </a>
            </Card>

            <Card 
              className="text-center p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer group" 
              onClick={() => window.open('https://www.google.com/maps/search/4+Georges+Street,+Aba,+Abia,+Nigeria', '_blank')}
              data-testid="card-address-contact"
            >
              <div className="h-8 w-8 text-primary mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Visit Us</h4>
              <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                4 Georges Street
                <br />
                Aba, Abia, Nigeria
              </div>
            </Card>

            <Card 
              className="text-center p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer group" 
              onClick={() => window.open('https://www.facebook.com/csuccesstoprank', '_blank')}
              data-testid="card-facebook-contact"
            >
              <div className="h-8 w-8 text-primary mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2">Follow Us</h4>
              <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                @csuccesstoprank
                <br />
                Facebook Page
              </div>
            </Card>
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
