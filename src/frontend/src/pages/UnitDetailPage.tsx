import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Bath,
  Bed,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useGetUnits } from "../hooks/useQueries";
import { getPricePerMonth } from "../utils/localSettings";

export default function UnitDetailPage() {
  const { unitId } = useParams({ from: "/units/$unitId" });
  const navigate = useNavigate();
  const { data: units, isLoading } = useGetUnits();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const unit = units?.find((u) => String(u.id) === unitId);
  const price = unit ? getPricePerMonth(String(unit.id)) : "";

  useEffect(() => {
    if (unit) {
      document.title = `Unit ${unit.unitNumber} – ${unit.buildingAddress} | Patel Properties`;
    } else {
      document.title = "Unit Details - Patel Properties Rental Homes Dalton GA";
    }
  }, [unit]);

  const nextImage = () => {
    if (!unit) return;
    setCurrentImageIndex((prev) => (prev + 1) % unit.images.length);
  };

  const prevImage = () => {
    if (!unit) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + unit.images.length) % unit.images.length,
    );
  };

  const handleContactClick = () => {
    if (!unit) return;
    navigate({
      to: "/contact",
      search: { property: `${unit.buildingAddress} - Unit ${unit.unitNumber}` },
    });
  };

  if (isLoading) {
    return (
      <div
        data-ocid="unit-detail.loading_state"
        className="min-h-[calc(100vh-4rem)] py-12"
      >
        <div className="container mx-auto px-4 max-w-4xl">
          <Skeleton className="h-9 w-28 mb-8" />
          <Skeleton className="h-[500px] w-full rounded-2xl mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-5 w-64" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-56" />
          </div>
        </div>
      </div>
    );
  }

  if (!unit) {
    return (
      <div
        data-ocid="unit-detail.error_state"
        className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12"
      >
        <div className="text-center px-4">
          <h2 className="text-2xl font-bold mb-3">Unit Not Found</h2>
          <p className="text-muted-foreground mb-6">
            This unit does not exist or may have been removed.
          </p>
          <Button
            data-ocid="unit-detail.back_button"
            onClick={() => navigate({ to: "/units" })}
            variant="outline"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to All Units
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-ocid="unit-detail.page"
      className="min-h-[calc(100vh-4rem)] py-12"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back button */}
        <Button
          data-ocid="unit-detail.back_button"
          variant="ghost"
          onClick={() => navigate({ to: "/units" })}
          className="mb-8 -ml-2 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          All Units
        </Button>

        {/* Photo Gallery */}
        <div className="relative rounded-2xl overflow-hidden bg-muted mb-10 shadow-lg">
          <div className="h-[340px] sm:h-[440px] md:h-[500px] w-full">
            {unit.images.length > 0 ? (
              <img
                src={unit.images[currentImageIndex]}
                alt={`${unit.buildingAddress} Unit ${unit.unitNumber} — view ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                No photos available
              </div>
            )}
          </div>

          {/* Not available overlay */}
          {!unit.isAvailable && (
            <div className="absolute top-0 left-0 right-0 bg-gray-900/85 text-white text-center py-3 text-sm font-semibold tracking-wider uppercase">
              Not Currently Available
            </div>
          )}

          {/* Navigation arrows */}
          {unit.images.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-3 top-1/2 -translate-y-1/2 opacity-85 hover:opacity-100 shadow-md"
                onClick={prevImage}
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-85 hover:opacity-100 shadow-md"
                onClick={nextImage}
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>

              {/* Dot indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {unit.images.map((img, index) => (
                  <button
                    key={`dot-${img.slice(-12)}-${index}`}
                    type="button"
                    aria-label={`Go to photo ${index + 1}`}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      index === currentImageIndex
                        ? "bg-white scale-110"
                        : "bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>

              {/* Counter */}
              <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full backdrop-blur-sm">
                {currentImageIndex + 1} / {unit.images.length}
              </div>
            </>
          )}
        </div>

        {/* Unit info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title + availability */}
            <div className="flex items-start gap-3 flex-wrap">
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                Unit {unit.unitNumber}
              </h1>
              {unit.isAvailable ? (
                <Badge className="bg-green-100 text-green-800 border-green-200 mt-1.5 text-sm px-3 py-0.5">
                  Available
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  className="bg-gray-100 text-gray-600 border-gray-200 mt-1.5 text-sm px-3 py-0.5"
                >
                  Not Available
                </Badge>
              )}
            </div>

            {/* Address */}
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-base">{unit.buildingAddress}</span>
            </div>

            {/* Bed / Bath */}
            <div className="flex flex-wrap gap-6 text-base">
              <div className="flex items-center gap-2">
                <Bed className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {Number(unit.bedrooms)} Bedroom
                  {Number(unit.bedrooms) !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="h-5 w-5 text-primary" />
                <span className="font-semibold">
                  {unit.bathrooms} Bathroom{unit.bathrooms !== 1 ? "s" : ""}
                </span>
              </div>
            </div>

            {/* Price */}
            {price && price !== "0" && (
              <div className="inline-block bg-primary/10 border border-primary/20 rounded-xl px-5 py-3">
                <p className="text-2xl font-bold text-primary">
                  ${Number(price).toLocaleString()}
                  <span className="text-base font-normal text-muted-foreground ml-1">
                    /month
                  </span>
                </p>
              </div>
            )}

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold mb-2">About this unit</h2>
              <p className="text-muted-foreground leading-relaxed">
                {unit.description}
              </p>
            </div>
          </div>

          {/* Contact sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-border bg-card shadow-sm p-6 space-y-4">
              <h3 className="text-lg font-bold">Interested in this unit?</h3>
              <p className="text-sm text-muted-foreground">
                Contact us to schedule a showing or ask about availability.
              </p>

              <Button
                data-ocid="unit-detail.contact_button"
                onClick={handleContactClick}
                disabled={!unit.isAvailable}
                className="w-full"
                size="lg"
                variant={unit.isAvailable ? "default" : "secondary"}
              >
                <Phone className="h-4 w-4 mr-2" />
                {unit.isAvailable
                  ? "Contact for Showing"
                  : "Not Currently Available"}
              </Button>

              {!unit.isAvailable && (
                <p className="text-xs text-muted-foreground text-center">
                  This unit is not currently accepting applications.
                </p>
              )}

              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Patel Properties</strong>
                  <br />
                  Dalton, GA
                  <br />
                  <a
                    href="tel:2243868378"
                    className="text-primary hover:underline"
                  >
                    224-386-8378
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
