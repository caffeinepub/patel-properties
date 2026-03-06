import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { FileText, Home, Phone } from "lucide-react";
import { useEffect } from "react";
import { getHeroImage } from "../utils/localSettings";

export default function HomePage() {
  const navigate = useNavigate();
  const heroImage = getHeroImage();

  useEffect(() => {
    document.title = "Home - Patel Properties Rental Homes Dalton GA";
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage || "/assets/generated/hero-banner.dim_1920x600.png"})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            Patel Properties – Dalton, GA Rentals
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto drop-shadow-md">
            Local 2-Bedroom Rentals — Easy Applications & Personal Service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate({ to: "/units" })}
              className="text-lg px-8"
            >
              <Home className="mr-2 h-5 w-5" />
              View Units
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate({ to: "/apply" })}
              className="text-lg px-8"
            >
              <FileText className="mr-2 h-5 w-5" />
              Download Application
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: "/contact" })}
              className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white"
            >
              <Phone className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Homes</h3>
              <p className="text-muted-foreground">
                Well-maintained 2-bedroom units in convenient Dalton locations
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Simple Process</h3>
              <p className="text-muted-foreground">
                Easy application process with quick response times
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personal Service</h3>
              <p className="text-muted-foreground">
                Direct communication with property management for all your needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your New Home?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our available units or contact us today to schedule a showing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate({ to: "/units" })}>
              View Available Units
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: "/contact" })}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
