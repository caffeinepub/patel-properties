import { Heart, Phone } from "lucide-react";
import type { ReactNode } from "react";
import Navigation from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const appIdentifier =
    typeof window !== "undefined"
      ? window.location.hostname
      : "patel-properties";

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">{children}</main>
      <footer className="bg-primary text-primary-foreground py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-3">Patel Properties</h3>
              <p className="text-sm opacity-90">
                Quality Rental Homes in Dalton, GA
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Contact</h3>
              <div className="flex items-center gap-2 text-sm opacity-90">
                <Phone className="h-4 w-4" />
                <a
                  href="tel:224-386-8378"
                  className="hover:opacity-100 transition-opacity"
                >
                  224-386-8378
                </a>
              </div>
              <p className="text-sm opacity-90 mt-2">
                526 Whitener Dr, Dalton, GA
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3">Hours</h3>
              <p className="text-sm opacity-90">By Appointment</p>
              <p className="text-sm opacity-90">Call to Schedule a Showing</p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-90">
            <p className="flex items-center justify-center gap-2">
              © {new Date().getFullYear()} Patel Properties. Built with{" "}
              <Heart className="h-4 w-4 fill-current" /> using{" "}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
