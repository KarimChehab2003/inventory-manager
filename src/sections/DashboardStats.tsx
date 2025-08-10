import StatsCard from "../components/StatsCard";
import { getDashboardStats } from "../features/products/constants";
import { useProductStats } from "../features/products/hooks";
import type { Product } from "../features/products/types";
import { getCategoriesCount, getLowStockCount, getProductsTotalValue, getTotalProducts } from "../utils/statsGetters";

function DashboardStats() {
    const { data: products, isSuccess } = useProductStats();

    if (!isSuccess || !products) return <div>No data available</div>

    const totalProductsCount = getTotalProducts(products as Product[]);
    const totalProductsValue = getProductsTotalValue(products as Product[]);
    const lowStockCount = getLowStockCount(products as Product[]);
    const categoriesCount = getCategoriesCount(products as Product[])

    const stats = getDashboardStats(totalProductsValue, lowStockCount, categoriesCount, totalProductsCount);

    return (
        <section className="py-4" >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {
                    stats.map((stat) => (
                        <StatsCard key={stat.title} {...stat} />
                    ))
                }
            </div>
        </section>
    );
}

export default DashboardStats;