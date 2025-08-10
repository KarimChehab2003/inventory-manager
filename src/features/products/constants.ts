import { FaBoxes, FaExclamationTriangle, FaLayerGroup } from "react-icons/fa";
import type { DashboardStats, Field } from "./types";
import { FaChartLine } from "react-icons/fa6";

export const addProductFields: Field[] = [
    {
        id: "name",
        label: "product name",
        type: "text"
    },
    {
        id: "sku",
        label: "SKU/Code",
        type: "text"
    },
    {
        id: "category",
        label: "category",
        type: "text"
    },
    {
        id: "price",
        label: "price ($)",
        type: "number"
    },
    {
        id: "quantity",
        label: "initial quantity",
        type: "number"
    },
]

export const stockLevels: string[] = ["Low Stock", "Normal", "High Stock"];

export const adjustStockFields: Field[] = [
    {
        id: "adjustmentType",
        label: "Adjustment Type",
        type: "select",
        options: ["Increase Stock", "Decrease Stock"]
    },
    {
        id: "quantity",
        label: "Quantity",
        type: "number"
    },
    {
        id: "reason",
        label: "Reason",
        type: "select",
        options: ["Stock Purchase", "Sale/Sold", "Damaged/Lost", "Customer Return", "Manual Correction", "Other"]
    },
]

export const getDashboardStats = (totalValue: number, lowStockCount: number, categoryCount: number, totalProducts: number): DashboardStats[] => [
    {
        icon: FaBoxes,
        title: "Total Products",
        iconColor: "text-blue-600",
        bgColor: "bg-blue-100",
        value: totalProducts,
    },
    {
        icon: FaChartLine,
        title: "Total Value",
        iconColor: "text-green-600",
        bgColor: "bg-green-100",
        value: totalValue,
    },
    {
        icon: FaExclamationTriangle,
        title: "Low Stock",
        iconColor: "text-yellow-600",
        bgColor: "bg-yellow-100",
        value: lowStockCount,
    },
    {
        icon: FaLayerGroup,
        title: "Categories",
        iconColor: "text-purple-600",
        bgColor: "bg-purple-100",
        value: categoryCount,
    }
]

