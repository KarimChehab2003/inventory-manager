import type { Timestamp } from "firebase/firestore";
import type { IconType } from "react-icons";

export type Product = {
    id: string;
    name: string,
    sku: string,
    category: string,
    quantity: number,
    price: number,
    lowStockThreshold: number,
    createdAt: Timestamp,
    updatedAt: Timestamp
}

export type ProductFormInput = Omit<Product, 'createdAt' | 'updatedAt'> & {
    createdAt: Date,
    updatedAt: Date
}

export type Field = {
    id: string,
    label: string,
    type: string,
    options?: string[]
}

export type DashboardStats = {
    icon: IconType,
    title: string,
    value: number,
    iconColor: string,
    bgColor: string
}

export type AdjustStockFormInput = {
    adjustmentType: "Increase Stock" | "Decrease Stock";
    quantity: number;
    reason:
    | "Stock Purchase"
    | "Sale/Sold"
    | "Damaged/Lost"
    | "Customer Return"
    | "Manual Correction"
    | "Other";
};
