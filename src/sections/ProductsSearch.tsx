import GenericSelect from "../components/GenericSelect";
import { stockLevels } from "../features/products/constants";
import { useProductStats } from "../features/products/hooks";
import { useInventoryStore } from "../features/products/store";
import type { Product } from "../features/products/types";
import { getCategories } from "../utils/statsGetters";

function ProductSearch() {
    const { data: products, isSuccess } = useProductStats();
    const { filterByName, filterByCategory, filterByStockLevel } = useInventoryStore();

    if (!isSuccess && !products) return <div>No products found</div>

    const categories = getCategories(products as Product[])

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        filterByName(event.target.value)
    }

    return (
        <section className=" py-4">
            <div className="bg-white flex flex-col md:flex-row justify-center md:items-center shadow-sm p-4 rounded-lg space-y-4 md:space-y-0 md:space-x-4">

                <input type="text" placeholder="Search products..." onChange={handleChange} className="px-3.5 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200 flex-1" />

                <GenericSelect firstOption="All Categories" options={categories} filterFunction={filterByCategory} />

                <GenericSelect firstOption="All Stock Levels" options={stockLevels} filterFunction={filterByStockLevel} />
            </div>
        </section>
    );
}

export default ProductSearch;