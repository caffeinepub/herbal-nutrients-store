import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    inStock: boolean;
    name: string;
    unit: string;
    description: string;
    category: string;
    benefits: Array<string>;
    price: number;
}
export interface Inquiry {
    email: string;
    message: string;
    storeName: string;
    phone: string;
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllProducts(): Promise<Array<Product>>;
    getProductById(id: bigint): Promise<Product | null>;
    removeProduct(id: bigint): Promise<void>;
    submitInquiry(storeName: string, phone: string, email: string, message: string): Promise<void>;
    updateProduct(id: bigint, updatedProduct: Product): Promise<void>;
}
