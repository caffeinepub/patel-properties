import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Unit {
    id: bigint;
    bedrooms: bigint;
    isAvailable: boolean;
    description: string;
    buildingAddress: string;
    unitNumber: string;
    bathrooms: number;
    images: Array<string>;
}
export interface backendInterface {
    addUnit(buildingAddress: string, unitNumber: string, bedrooms: bigint, bathrooms: number, description: string, images: Array<string>, isAvailable: boolean): Promise<bigint>;
    deleteUnit(id: bigint): Promise<boolean>;
    getUnits(): Promise<Array<Unit>>;
    updateUnit(id: bigint, buildingAddress: string, unitNumber: string, bedrooms: bigint, bathrooms: number, description: string, images: Array<string>, isAvailable: boolean): Promise<boolean>;
}
