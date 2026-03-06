import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download, FileText, Mail, Phone } from "lucide-react";
import { useEffect } from "react";

export default function ApplyPage() {
  useEffect(() => {
    document.title = "Apply - Patel Properties Rental Homes Dalton GA";
  }, []);

  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement("a");
    link.href = "/rental-application.pdf";
    link.download = "Patel-Properties-Rental-Application.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Apply for a Rental
          </h1>
          <p className="text-lg text-muted-foreground">
            Start your application process today. It's quick and easy!
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl">Rental Application</CardTitle>
            <CardDescription className="text-base">
              Download, complete, and submit by email or phone.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button size="lg" onClick={handleDownload} className="text-lg px-8">
              <Download className="mr-2 h-5 w-5" />
              Download Rental Application PDF
            </Button>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Step 1: Download
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Click the button above to download the rental application form
                as a PDF file.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Step 2: Complete
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Fill out all required fields in the application form. Please be
                thorough and accurate.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Step 3: Submit by Email
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Email your completed application to us. We'll review it and get
                back to you promptly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Step 3: Or Call Us
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Prefer to submit by phone? Call us at{" "}
                <a
                  href="tel:224-386-8378"
                  className="text-primary font-medium hover:underline"
                >
                  224-386-8378
                </a>
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle>Application Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Valid government-issued photo ID</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  Proof of income (pay stubs, employment letter, etc.)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>References from previous landlords</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Background and credit check authorization</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
