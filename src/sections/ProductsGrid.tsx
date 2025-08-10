import { FaPenToSquare, FaPlusMinus } from "react-icons/fa6";
import GenericBadge from "../components/GenericBadge";
import LoadingSpinner from "../components/LoadingSpinner";
import { useDeleteProduct, usePaginatedProducts } from "../features/products/hooks";
import { getStockLevel } from "../utils/statsGetters";
import { FaTrash } from "react-icons/fa";
import { useInventoryStore } from "../features/products/store";
import GenericForm from "../components/GenericForm";
import { addProductFields, adjustStockFields } from "../features/products/constants";
import { useState } from "react";
import type { Product } from "../features/products/types";

function ProductsGrid() {
    const { products, isSuccess, isFetching } = usePaginatedProducts();
    const { mutate: deleteProductMutation, isPending } = useDeleteProduct();
    const { modalType, setModalType, toggleModal, filters } = useInventoryStore();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

    if (!isSuccess && !products) return <div>No data found</div>

    const filteredProducts = products.filter((product) => {
        const productStockLevel = getStockLevel(product.quantity).title;

        const nameMatches = filters.name ? product.name.toLowerCase().includes(filters.name.toLowerCase()) : true;

        const categoryMatches = filters.category === "All Categories" ? true : product.category.toLowerCase() === filters.category.toLowerCase();

        const stockLevelMatches = filters.stockLevel === "All Stock Levels" ? true : productStockLevel.toLowerCase() === filters.stockLevel.toLowerCase()

        return nameMatches && categoryMatches && stockLevelMatches;
    })
    return (
        <section className="rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto relative">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {
                                ["product", "sku", "category", "price", "stock", "actions"].map((header) => (
                                    <th key={header} className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider text-left">{header}</th>
                                ))
                            }
                        </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200 relative">
                        {
                            isFetching && (
                                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                                    <LoadingSpinner message="Fetching products..." />
                                </div>
                            )
                        }
                        {
                            isPending && (
                                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                                    <LoadingSpinner message="Updating products..." />
                                </div>
                            )
                        }
                        {
                            filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500 italic">
                                        No products found
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product) => (

                                    <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-200 text-sm">

                                        <td className="px-6 py-4 whitespace-nowrap text-gray-900 font-medium capitalize">{product.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">{product.sku}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <GenericBadge title={product.category} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-900">${product.price.toFixed(2)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap space-x-2">
                                            <span className="text-gray-900 font-medium">{product.quantity}</span>
                                            <GenericBadge {...getStockLevel(product.quantity)} />
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4 whitespace-nowrap inline-flex space-x-2">
                                            <FaPenToSquare title="Edit" onClick={() => {
                                                setSelectedProduct(product)
                                                setModalType("update");
                                            }} className="text-blue-600 hover:text-blue-900 transition-colors duration-300 text-lg cursor-pointer" />

                                            <FaPlusMinus title="Adjust Stock" onClick={() => {
                                                setSelectedProduct(product);
                                                setModalType("adjust")
                                            }} className="text-green-600 hover:text-green-900 transition-colors duration-300 text-lg cursor-pointer" />

                                            <FaTrash title="Delete" onClick={() => deleteProductMutation(product.id)} className="text-red-600 hover:text-red-900 transition-colors duration-300 text-lg cursor-pointer" />
                                        </td>
                                    </tr>
                                ))
                            )
                        }
                    </tbody>
                </table>
            </div>
            {
                modalType === "update" && (
                    <GenericForm title="Edit Product" type="update" fields={addProductFields} closeModal={() => {
                        toggleModal();
                        setSelectedProduct(null)
                    }} product={selectedProduct!} />
                )
            }
            {
                modalType === "adjust" && (
                    <GenericForm title="Adjust Stock" type="adjust" fields={adjustStockFields} closeModal={() => {
                        toggleModal();
                        setSelectedProduct(null)
                    }} product={selectedProduct!} />
                )
            }
        </section>
    );
}

export default ProductsGrid;