import type { Product } from "../features/products/types";

export const getTotalProducts = (products: Product[]) => {
    return products.length;
}

export const getProductsTotalValue = (products: Product[]) => {
    return products.reduce((totalValue, currentProduct) => totalValue + (currentProduct.price * currentProduct.quantity), 0)
}

export const getLowStockCount = (products: Product[]) => {
    let lowStockCount = 0;
    products.forEach((product) => {
        const isLowStock = product.quantity < product.lowStockThreshold
        if (isLowStock) lowStockCount++;
    });
    return lowStockCount;
}


export const getCategories = (products: Product[]) => {
    const categories: string[] = [];
    products.forEach((product) => {
        const productToLowerCase = product.category.toLowerCase();
        const isCategoryNotIncluded = !categories.includes(productToLowerCase);
        if (isCategoryNotIncluded)
            categories.push(productToLowerCase);
    })
    return categories;
}

export const getCategoriesCount = (products: Product[]) => {
    const categories = getCategories(products);
    return categories.length;
}

export const getStockLevel = (stock: number) => {
    // High Stock
    if (stock > 50) return {
        title: "High Stock",
        textColor: "text-green-800",
        bgColor: "bg-green-100"
    };

    // Normal
    if (stock <= 50 && stock >= 10) return {
        title: "Normal",
        textColor: "text-yellow-800",
        bgColor: "bg-yellow-100"
    };

    // Low Stock
    return {
        title: "Low Stock",
        textColor: "text-red-800",
        bgColor: "bg-red-100"
    };
}