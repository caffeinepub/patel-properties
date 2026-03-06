import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Unit } from "../backend.d";
import { useActor } from "./useActor";

export function useGetUnits() {
  const { actor, isFetching } = useActor();
  return useQuery<Unit[]>({
    queryKey: ["units"],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getUnits();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddUnit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      buildingAddress: string;
      unitNumber: string;
      bedrooms: bigint;
      bathrooms: number;
      description: string;
      images: string[];
      isAvailable: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addUnit(
        params.buildingAddress,
        params.unitNumber,
        params.bedrooms,
        params.bathrooms,
        params.description,
        params.images,
        params.isAvailable,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
    },
  });
}

export function useUpdateUnit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      id: bigint;
      buildingAddress: string;
      unitNumber: string;
      bedrooms: bigint;
      bathrooms: number;
      description: string;
      images: string[];
      isAvailable: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateUnit(
        params.id,
        params.buildingAddress,
        params.unitNumber,
        params.bedrooms,
        params.bathrooms,
        params.description,
        params.images,
        params.isAvailable,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
    },
  });
}

export function useDeleteUnit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteUnit(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
    },
  });
}
