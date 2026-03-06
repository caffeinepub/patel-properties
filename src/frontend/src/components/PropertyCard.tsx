import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Bath, Bed, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { getPricePerMonth } from "../utils/localSettings";

interface PropertyCardProps {
  id?: bigint;
  address: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  description: string;
  images: string[];
  isAvailable: boolean;
}

export default function PropertyCard({
  id,
  address,
  unitNumber,
  bedrooms,
  bathrooms,
  description,
  images,
  isAvailable,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  const price = id ? getPricePerMonth(String(id)) : "";

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate({
      to: "/contact",
      search: { property: `${address} - Unit ${unitNumber}` },
    });
  };

  const handleCardClick = () => {
    if (id !== undefined) {
      navigate({ to: "/units/$unitId", params: { unitId: String(id) } });
    }
  };

  return (
    <Card
      data-ocid="units.unit.card"
      onClick={handleCardClick}
      className={`overflow-hidden transition-shadow cursor-pointer ${isAvailable ? "hover:shadow-lg" : "opacity-75"} ${id !== undefined ? "hover:ring-1 hover:ring-primary/40" : ""}`}
    >
      <div className="relative aspect-[4/3] bg-muted">
        {images.length > 0 ? (
          <img
            src={images[currentImageIndex]}
            alt={`${address} Unit ${unitNumber} - view ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-sm">
            No photos available
          </div>
        )}

        {/* Not Available overlay banner */}
        {!isAvailable && (
          <div className="absolute top-0 left-0 right-0 bg-gray-800/90 text-white text-center py-2 text-sm font-semibold tracking-wide">
            Not Currently Available
          </div>
        )}

        {images.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((img, index) => (
                <div
                  key={img}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl">Unit {unitNumber}</CardTitle>
          {isAvailable ? (
            <Badge className="bg-green-100 text-green-800 border-green-200 shrink-0">
              Available
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="bg-gray-100 text-gray-600 border-gray-200 shrink-0"
            >
              Not Available
            </Badge>
          )}
        </div>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Bed className="h-4 w-4 text-primary" />
            <span className="font-medium">
              {bedrooms} Bed{bedrooms !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-primary" />
            <span className="font-medium">
              {bathrooms} Bath{bathrooms !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Price per month */}
        {price && price !== "0" && (
          <div className="mt-3">
            <span className="text-lg font-bold text-primary">
              ${Number(price).toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground ml-1">/month</span>
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleContactClick}
          className="w-full"
          size="lg"
          disabled={!isAvailable}
          variant={isAvailable ? "default" : "secondary"}
        >
          {isAvailable
            ? "Contact for Availability & Showings"
            : "Not Currently Available"}
        </Button>
      </CardFooter>
    </Card>
  );
}
