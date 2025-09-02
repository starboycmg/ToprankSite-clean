import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Handshake, GraduationCap, TrendingUp, Users, Package, MapPin } from "lucide-react";

export default function Distributor() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest. Our partnership team will review your application and contact you within 3-5 business days.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="py-16 sm:py-20 lg:py-24 page-fade-in">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 px-4">Become a Distributor</h1>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            Join our network of trusted distributors and bring quality pest control solutions to your community.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <Card className="text-center p-6 border border-border">
            <Handshake className="h-12 w-12 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Partnership Benefits</h3>
            <p className="text-muted-foreground text-sm">Competitive margins and exclusive territory rights</p>
          </Card>
          <Card className="text-center p-6 border border-border">
            <GraduationCap className="h-12 w-12 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Training & Support</h3>
            <p className="text-muted-foreground text-sm">Comprehensive product training and ongoing support</p>
          </Card>
          <Card className="text-center p-6 border border-border">
            <TrendingUp className="h-12 w-12 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Marketing Materials</h3>
            <p className="text-muted-foreground text-sm">Professional marketing and sales support materials</p>
          </Card>
        </div>

        {/* Requirements & Opportunities */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Partnership Requirements
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Established business in agricultural or chemical distribution</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Minimum 2 years of relevant industry experience</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Valid business registration and tax compliance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Adequate storage and distribution facilities</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Commitment to product training and safety standards</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Package className="mr-2 h-5 w-5" />
                What We Provide
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Exclusive distribution rights in designated territories</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Competitive wholesale pricing and payment terms</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Product training and technical support</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Marketing materials and promotional support</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2"></span>
                  <span>Regular business development consultation</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Current Opportunities */}
        <div className="mb-16 bg-secondary/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8 flex items-center justify-center">
            <MapPin className="mr-2 h-6 w-6" />
            Current Distribution Opportunities
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Lagos State</h4>
              <p className="text-sm text-muted-foreground">Metropolitan and suburban areas</p>
              <div className="mt-2 text-xs text-primary font-medium">High Priority</div>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Rivers State</h4>
              <p className="text-sm text-muted-foreground">Port Harcourt and surrounding regions</p>
              <div className="mt-2 text-xs text-primary font-medium">Open</div>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Kaduna State</h4>
              <p className="text-sm text-muted-foreground">Agricultural and urban markets</p>
              <div className="mt-2 text-xs text-primary font-medium">Available</div>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Kano State</h4>
              <p className="text-sm text-muted-foreground">Commercial and agricultural sectors</p>
              <div className="mt-2 text-xs text-primary font-medium">Open</div>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Ogun State</h4>
              <p className="text-sm text-muted-foreground">Industrial and agricultural areas</p>
              <div className="mt-2 text-xs text-primary font-medium">Available</div>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold mb-2">Other States</h4>
              <p className="text-sm text-muted-foreground">Contact us for specific territories</p>
              <div className="mt-2 text-xs text-muted-foreground font-medium">Inquire</div>
            </Card>
          </div>
        </div>

        {/* Application Form */}
        <Card className="max-w-3xl mx-auto shadow-lg border border-border">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-6">Distributor Application</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name *</Label>
                  <Input 
                    id="companyName" 
                    name="companyName"
                    placeholder="Your company name" 
                    required 
                    data-testid="input-company-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Contact Person *</Label>
                  <Input 
                    id="contactPerson" 
                    name="contactPerson"
                    placeholder="Full name" 
                    required 
                    data-testid="input-contact-person"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email" 
                    placeholder="business@email.com" 
                    required 
                    data-testid="input-distributor-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input 
                    id="phone" 
                    name="phone"
                    type="tel" 
                    placeholder="+234 xxx xxx xxxx" 
                    required 
                    data-testid="input-distributor-phone"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="businessLocation">Business Location *</Label>
                <Input 
                  id="businessLocation" 
                  name="businessLocation"
                  placeholder="City, State, Nigeria" 
                  required 
                  data-testid="input-business-location"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="businessFocus">Current Business Focus *</Label>
                <Select name="businessFocus" required>
                  <SelectTrigger data-testid="select-business-focus">
                    <SelectValue placeholder="Select your business focus" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="agricultural-supplies">Agricultural Supplies</SelectItem>
                    <SelectItem value="chemical-distribution">Chemical Distribution</SelectItem>
                    <SelectItem value="retail-pharmacy">Retail Pharmacy</SelectItem>
                    <SelectItem value="hardware-store">Hardware Store</SelectItem>
                    <SelectItem value="wholesale-trade">Wholesale Trade</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="yearsInBusiness">Years in Business *</Label>
                <Select name="yearsInBusiness" required>
                  <SelectTrigger data-testid="select-years-business">
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less-than-1">Less than 1 year</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5-10">5-10 years</SelectItem>
                    <SelectItem value="more-than-10">More than 10 years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="territoryInterest">Territory of Interest</Label>
                <Select name="territoryInterest">
                  <SelectTrigger data-testid="select-territory">
                    <SelectValue placeholder="Select preferred territory" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lagos">Lagos State</SelectItem>
                    <SelectItem value="rivers">Rivers State</SelectItem>
                    <SelectItem value="kaduna">Kaduna State</SelectItem>
                    <SelectItem value="kano">Kano State</SelectItem>
                    <SelectItem value="ogun">Ogun State</SelectItem>
                    <SelectItem value="other">Other (specify in message)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information</Label>
                <Textarea 
                  id="additionalInfo" 
                  name="additionalInfo"
                  rows={4} 
                  placeholder="Tell us about your distribution experience, target market, storage facilities, and why you want to partner with us..." 
                  data-testid="textarea-additional-info"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting}
                data-testid="button-submit-application"
              >
                {isSubmitting ? "Submitting Application..." : "Submit Application"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">What Happens Next?</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-2">Application Review</h4>
              <p className="text-muted-foreground text-sm">
                Our team reviews your application within 3-5 business days
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-2">Initial Discussion</h4>
              <p className="text-muted-foreground text-sm">
                Phone or video call to discuss partnership details and requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-2">Partnership Setup</h4>
              <p className="text-muted-foreground text-sm">
                Contract signing, training schedule, and first order placement
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
