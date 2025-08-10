import { usePaginatedProducts, useProductStats } from "../features/products/hooks";

function Pagination() {
    const { page, next, previous, hasNextPage, hasPreviousPage } = usePaginatedProducts()
    const { data: products } = useProductStats();

    const pageSize = 10;
    const totalCount = products?.length || 0;

    const start = totalCount === 0 ? 0 : page * pageSize + 1;
    const end = Math.min((page + 1) * pageSize, totalCount);
    return (
        <section className="max-w-7xl mx-auto flex justify-between items-center py-4">
            <p className="text-gray-600 text-sm">{`Showing ${start} to ${end} of ${totalCount} products`}</p>
            <div className="flex items-center space-x-2">
                <button onClick={previous} disabled={!hasPreviousPage} className={`px-3.5 py-2 border border-gray-300 rounded-md capitalize ${hasPreviousPage ? "cursor-pointer" : "cursor-not-allowed opacity-55"}`}>
                    previous
                </button>
                <button onClick={next} disabled={!hasNextPage} className={`px-3.5 py-2 border border-gray-300 rounded-md capitalize ${hasNextPage ? "cursor-pointer" : "cursor-not-allowed opacity-55"}`}>
                    next
                </button>
            </div>
        </section>
    );
}

export default Pagination;