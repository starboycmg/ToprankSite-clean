import { Card, CardContent } from "@/components/ui/card";

export default function Privacy() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground">
            Last updated: December 2024
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground mb-4">
                C‑SUCCESS MULTISERVICE LTD ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how your personal information is collected, used, and disclosed by our company.
              </p>
              <p className="text-muted-foreground">
                This policy applies to our website and all related services. By using our website, 
                you consent to the data collection and use practices described in this policy.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                  <p className="text-muted-foreground">
                    We may collect personal information you provide directly to us, such as:
                  </p>
                  <ul className="list-disc pl-6 mt-2 text-muted-foreground">
                    <li>Name and contact information (email, phone, address)</li>
                    <li>Company information for distributor applications</li>
                    <li>Communication preferences</li>
                    <li>Any other information you choose to provide</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2">Usage Information</h3>
                  <p className="text-muted-foreground">
                    We automatically collect certain information when you visit our website, including:
                  </p>
                  <ul className="list-disc pl-6 mt-2 text-muted-foreground">
                    <li>IP address and device information</li>
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Referring website addresses</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Responding to your inquiries and providing customer support</li>
                <li>Processing distributor applications</li>
                <li>Sending product information and updates</li>
                <li>Improving our website and services</li>
                <li>Complying with legal obligations</li>
                <li>Protecting against fraud and abuse</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Information Sharing</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties except:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>With your explicit consent</li>
                <li>To trusted service providers who assist in operating our website</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or merger</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. However, no method of 
                transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
              <p className="text-muted-foreground mb-4">
                You have certain rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Access: Request copies of your personal data</li>
                <li>Rectification: Request correction of inaccurate data</li>
                <li>Erasure: Request deletion of your personal data</li>
                <li>Objection: Object to our processing of your data</li>
                <li>Portability: Request transfer of your data</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
              <p className="text-muted-foreground">
                Our website uses cookies and similar tracking technologies to enhance your experience. 
                Cookies are small data files stored on your device. You can control cookies through 
                your browser settings, but disabling them may affect website functionality.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new policy on this page and updating the "Last updated" date. 
                Your continued use of our website after changes constitutes acceptance of the new policy.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div className="space-y-2 text-muted-foreground">
                <div><strong>Email:</strong> toprankproducts@gmail.com</div>
                <div><strong>Phone:</strong> +234 08131112348</div>
                <div><strong>Address:</strong> 4 Georges Street By Port Harcourt Road, Aba, Aba South, Abia, Nigeria</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
