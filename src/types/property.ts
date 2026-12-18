
export type PropertyType =
    | "Casa"
    | "Departamento"
    | "Terreno"
    | "Cochera"
    | "Local"
    | "Galpón";

export type OperationType = "Venta" | "Alquiler";

export interface Property {
    id: string;
    slug: string;
    title: string;
    type: PropertyType;
    operation: OperationType;
    location: string;
    address: string;
    price: number | null;
    currency: "USD" | "ARS";
    bedrooms?: number;
    bathrooms?: number;
    area?: number;
    description: string;
    features: string[];
    images: string[];
    featured: boolean;
    status: "consultar" | "reservada" | "vendida";
}
