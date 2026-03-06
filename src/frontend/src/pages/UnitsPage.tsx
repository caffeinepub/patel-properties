import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Building2 } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Unit } from "../backend.d";
import PropertyCard from "../components/PropertyCard";
import { useAddUnit, useGetUnits } from "../hooks/useQueries";

const SEED_526: Array<Omit<Unit, "id">> = Array.from({ length: 6 }, (_, i) => ({
  buildingAddress: "526 Whitener Dr, Dalton, GA",
  unitNumber: String(i + 1),
  bedrooms: BigInt(2),
  bathrooms: 1.5,
  description:
    "Spacious 2-bedroom unit with 1.5 bathrooms. Modern amenities and convenient location near shopping and schools.",
  images: [
    "/assets/e7f5f1f2c6f344386f758f1572261600-cc_ft_768.webp",
    "/assets/IMG_1675.PNG",
    "/assets/IMG_1676.PNG",
  ],
  isAvailable: true,
}));

const SEED_436: Array<Omit<Unit, "id">> = Array.from({ length: 6 }, (_, i) => ({
  buildingAddress: "436 Whitener Dr, Dalton, GA",
  unitNumber: String(i + 1),
  bedrooms: BigInt(2),
  bathrooms: 1.0,
  description:
    "Comfortable 2-bedroom unit with 1 bathroom. Well-maintained property in a quiet neighborhood with easy access to downtown.",
  images: [
    "/assets/e7f5f1f2c6f344386f758f1572261600-cc_ft_768.webp",
    "/assets/IMG_1678.PNG",
    "/assets/IMG_1680.PNG",
    "/assets/IMG_1679.jpg",
  ],
  isAvailable: true,
}));

const SEED_UNITS = [...SEED_526, ...SEED_436];

export default function UnitsPage() {
  const { data: units, isLoading, isError } = useGetUnits();
  const addUnit = useAddUnit();
  const seedingRef = useRef(false);

  useEffect(() => {
    document.title =
      "Available Units - Patel Properties Rental Homes Dalton GA";
  }, []);

  // Seed data on first load if backend is empty
  useEffect(() => {
    if (!isLoading && units && units.length === 0 && !seedingRef.current) {
      seedingRef.current = true;
      const seedAll = async () => {
        for (const unit of SEED_UNITS) {
          await addUnit.mutateAsync({
            buildingAddress: unit.buildingAddress,
            unitNumber: unit.unitNumber,
            bedrooms: unit.bedrooms,
            bathrooms: unit.bathrooms,
            description: unit.description,
            images: unit.images,
            isAvailable: unit.isAvailable,
          });
        }
      };
      seedAll().catch(console.error);
    }
  }, [isLoading, units, addUnit]);

  // Group units by building address
  const groupedUnits: Record<string, Unit[]> = {};
  if (units) {
    for (const unit of units) {
      if (!groupedUnits[unit.buildingAddress]) {
        groupedUnits[unit.buildingAddress] = [];
      }
      groupedUnits[unit.buildingAddress].push(unit);
    }
    // Sort units within each building by unit number
    for (const address in groupedUnits) {
      groupedUnits[address].sort((a, b) => {
        const numA = Number.parseInt(a.unitNumber) || 0;
        const numB = Number.parseInt(b.unitNumber) || 0;
        return numA - numB;
      });
    }
  }

  const buildingAddresses = Object.keys(groupedUnits).sort();

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Available Rental Units
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our quality 2-bedroom rental properties in Dalton, GA.
            Contact us to schedule a showing or check availability.
          </p>
        </div>

        {isLoading || addUnit.isPending ? (
          <div
            data-ocid="units.loading_state"
            className="space-y-12 max-w-6xl mx-auto"
          >
            {[1, 2].map((buildingIdx) => (
              <div key={buildingIdx}>
                <Skeleton className="h-8 w-64 mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from(
                    { length: 6 },
                    (_, i) => `skel-${buildingIdx}-${i}`,
                  ).map((skelKey) => (
                    <div key={skelKey} className="space-y-3">
                      <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div data-ocid="units.error_state" className="text-center py-16">
            <p className="text-destructive text-lg">
              Failed to load units. Please try again.
            </p>
          </div>
        ) : buildingAddresses.length === 0 ? (
          <div data-ocid="units.empty_state" className="text-center py-16">
            <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-lg">
              No units are currently listed.
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Please check back soon or contact us directly.
            </p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <Accordion
              type="multiple"
              defaultValue={buildingAddresses}
              className="space-y-4"
            >
              {buildingAddresses.map((address, idx) => {
                const buildingUnits = groupedUnits[address];
                const availableCount = buildingUnits.filter(
                  (u) => u.isAvailable,
                ).length;

                return (
                  <AccordionItem
                    key={address}
                    value={address}
                    data-ocid={`units.building.item.${idx + 1}`}
                    className="border border-border rounded-xl px-6 shadow-sm bg-card"
                  >
                    <AccordionTrigger
                      data-ocid={`units.building.toggle.${idx + 1}`}
                      className="hover:no-underline py-6"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <Building2 className="h-6 w-6 text-primary shrink-0" />
                        <div>
                          <h2 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                            {address}
                          </h2>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-muted-foreground text-sm">
                              {buildingUnits.length} unit
                              {buildingUnits.length !== 1 ? "s" : ""}
                            </span>
                            <Badge
                              variant={
                                availableCount > 0 ? "default" : "secondary"
                              }
                              className="text-xs"
                            >
                              {availableCount} available
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="pb-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {buildingUnits.map((unit, unitIdx) => (
                          <div
                            key={String(unit.id)}
                            data-ocid={`units.unit.item.${unitIdx + 1}`}
                          >
                            <PropertyCard
                              id={unit.id}
                              address={unit.buildingAddress}
                              unitNumber={unit.unitNumber}
                              bedrooms={Number(unit.bedrooms)}
                              bathrooms={unit.bathrooms}
                              description={unit.description}
                              images={unit.images}
                              isAvailable={unit.isAvailable}
                            />
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            All units are subject to availability. Contact us for current
            openings and to schedule a tour.
          </p>
        </div>
      </div>
    </div>
  );
}
