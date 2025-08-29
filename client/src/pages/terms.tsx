import { Card, CardContent } from "@/components/ui/card";

export default function Terms() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-lg text-muted-foreground">
            Last updated: December 2024
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using this website, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, 
                please do not use this service.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Use License</h2>
              <p className="text-muted-foreground mb-4">
                Permission is granted to temporarily download one copy of the materials on 
                C‑SUCCESS MULTISERVICE LTD's website for personal, non-commercial transitory viewing only.
              </p>
              <p className="text-muted-foreground mb-4">This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Product Information</h2>
              <p className="text-muted-foreground mb-4">
                The information provided on this website about our insecticide products is for general 
                information purposes only. While we strive to keep the information up to date and correct:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>We make no representations or warranties about the completeness or accuracy of the information</li>
                <li>Product availability and pricing may vary</li>
                <li>Always follow product labels and safety instructions</li>
                <li>Consult with agricultural experts for specific application advice</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Product Safety and Liability</h2>
              <p className="text-muted-foreground mb-4">
                Our products are designed for residential and commercial indoor pest control use. Users must:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Read and follow all product labels and safety instructions</li>
                <li>Use appropriate personal protective equipment</li>
                <li>Store products safely away from children and pets</li>
                <li>Comply with local regulations and application guidelines</li>
                <li>Follow application guidelines for indoor use</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                C‑SUCCESS MULTISERVICE LTD is not liable for damages resulting from improper use 
                of products or failure to follow safety instructions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Distributor Applications</h2>
              <p className="text-muted-foreground mb-4">
                Submission of a distributor application does not guarantee acceptance. We reserve the right to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Accept or reject applications at our discretion</li>
                <li>Request additional information or documentation</li>
                <li>Modify partnership terms based on territory and market conditions</li>
                <li>Terminate distributor agreements for breach of terms</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Regulatory Compliance</h2>
              <p className="text-muted-foreground">
                Our products are manufactured in compliance with international standards and are 
                approved by relevant Nigerian regulatory authorities including NAFDAC and SON. 
                Users must ensure compliance with all applicable local, state, and federal regulations 
                regarding the purchase, storage, and use of chemical products.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
              <p className="text-muted-foreground">
                The materials on C‑SUCCESS MULTISERVICE LTD's website are provided on an 'as is' basis. 
                C‑SUCCESS MULTISERVICE LTD makes no warranties, expressed or implied, and hereby 
                disclaims and negates all other warranties including without limitation, implied 
                warranties or conditions of merchantability, fitness for a particular purpose, 
                or non-infringement of intellectual property or other violation of rights.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Limitations</h2>
              <p className="text-muted-foreground">
                In no event shall C‑SUCCESS MULTISERVICE LTD or its suppliers be liable for any 
                damages (including, without limitation, damages for loss of data or profit, or 
                due to business interruption) arising out of the use or inability to use the 
                materials on the website, even if C‑SUCCESS MULTISERVICE LTD or its authorized 
                representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Accuracy of Materials</h2>
              <p className="text-muted-foreground">
                The materials appearing on the website could include technical, typographical, 
                or photographic errors. C‑SUCCESS MULTISERVICE LTD does not warrant that any 
                of the materials on its website are accurate, complete, or current. 
                C‑SUCCESS MULTISERVICE LTD may make changes to the materials contained on its 
                website at any time without notice.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
              <p className="text-muted-foreground">
                These terms and conditions are governed by and construed in accordance with the 
                laws of Nigeria, and you irrevocably submit to the exclusive jurisdiction of the 
                courts in that State or location.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-muted-foreground">
                <div><strong>Email:</strong> toprankproducts@gmail.com</div>
                <div><strong>Phone:</strong> +234 08131112348 / +234 09096022577</div>
                <div><strong>Address:</strong> 4 Georges Street By Port Harcourt Road, Aba, Aba South, Abia, Nigeria</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
