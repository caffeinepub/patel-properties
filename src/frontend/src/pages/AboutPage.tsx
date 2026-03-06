import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Home, Users } from "lucide-react";
import { useEffect } from "react";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About & FAQs - Patel Properties Rental Homes Dalton GA";
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Patel Properties
          </h1>
          <p className="text-lg text-muted-foreground">
            Your trusted partner for quality rental homes in Dalton, GA
          </p>
        </div>

        {/* About Section */}
        <div className="mb-16">
          <Card>
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed mb-6">
                Patel Properties is a locally-owned and operated rental property
                management company serving the Dalton, Georgia community. We
                specialize in providing quality 2-bedroom rental homes with a
                focus on personal service and tenant satisfaction.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                With multiple well-maintained properties on Whitener Drive, we
                offer convenient locations, modern amenities, and responsive
                management. Our commitment is to make the rental process as
                smooth and straightforward as possible, from application to
                move-in and throughout your tenancy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Home className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Quality Homes</h3>
                  <p className="text-sm text-muted-foreground">
                    Well-maintained properties in great locations
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Personal Service</h3>
                  <p className="text-sm text-muted-foreground">
                    Direct communication with management
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">Local Expertise</h3>
                  <p className="text-sm text-muted-foreground">
                    Years of experience in Dalton rentals
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div>
          <h2 className="text-3xl font-bold mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">
                How do I apply for a rental property?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Applying is easy! Simply visit our Apply page and download the
                  rental application PDF. Complete all required fields, gather
                  the necessary documentation (ID, proof of income, references),
                  and submit your application either by email or by calling us
                  at 224-386-8378. We'll review your application and contact you
                  within 1-2 business days.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">
                What is your typical response time?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  We pride ourselves on quick response times. For general
                  inquiries, we typically respond within 24 hours. For rental
                  applications, we aim to complete our review and get back to
                  you within 1-2 business days. If you need urgent assistance,
                  please call us directly at 224-386-8378.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">
                How do I schedule a property walk-through?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  To schedule a showing, you can either call us at 224-386-8378
                  or use the contact form on our Contact page. Let us know which
                  property you're interested in and your preferred dates and
                  times. We'll work with you to find a convenient time for a
                  walk-through. Showings are typically available during business
                  hours and by appointment only.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">
                What are the lease terms?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  We offer flexible lease terms, typically ranging from 6 to 12
                  months. Specific terms, including rent amount, security
                  deposit, and move-in costs, will be discussed during the
                  application process. We're happy to work with you to find
                  terms that fit your needs.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left">
                Are pets allowed?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Pet policies vary by property. Please contact us directly to
                  discuss your specific situation. We understand that pets are
                  part of the family and will work with you when possible.
                  Additional deposits or monthly pet fees may apply.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left">
                What utilities are included in the rent?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground leading-relaxed">
                  Utility arrangements vary by property. Typically, tenants are
                  responsible for electricity, gas, water, and internet/cable
                  services. Specific details about utility responsibilities will
                  be clearly outlined in your lease agreement. Contact us for
                  information about a specific property.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Contact CTA */}
        <Card className="mt-12 bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Still Have Questions?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-4">We're here to help! Contact us anytime.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:224-386-8378"
                className="inline-flex items-center justify-center rounded-md bg-primary-foreground text-primary px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                Call 224-386-8378
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border-2 border-primary-foreground px-6 py-3 font-medium hover:bg-primary-foreground/10 transition-colors"
              >
                Send a Message
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
