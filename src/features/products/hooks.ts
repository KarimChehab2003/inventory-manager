import { useMutation, useQueryClient, useQuery, keepPreviousData } from "@tanstack/react-query";
import { updateProduct, addProduct, deleteProduct, getPaginatedProducts, getAllProducts } from "./firebase";
import type { Product } from "./types";
import { useEffect } from "react";
import { useInventoryStore } from "./store";

const PAGE_SIZE = 10;

export const usePaginatedProducts = () => {

    const { page, cursors, setPage, addCursor } = useInventoryStore();
    const cursor = cursors[page] ?? null;

    const query = useQuery({
        queryKey: ["products", "paginated", page],
        queryFn: () => getPaginatedProducts(PAGE_SIZE, cursor),
        placeholderData: keepPreviousData
    });

    useEffect(() => {
        if (query.data?.lastDoc && cursors.length === page + 1) {
            addCursor(query.data.lastDoc);
        }
    }, [query.data]);

    const next = () => {
        if (query.data?.data.length === PAGE_SIZE)
            setPage(page + 1);
    }

    const previous = () => {
        if (page > 0) {
            setPage(page - 1);
        }
    }

    return {
        products: query.data?.data ?? [],
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        isError: query.isError,
        isSuccess: query.isSuccess,
        isPending: query.isPending,
        page,
        hasNextPage: query.data?.hasNext ?? false,
        hasPreviousPage: page > 0,
        next,
        previous
    }
}

export const useProductStats = () => {
    return useQuery({
        queryKey: ["productStats"],
        queryFn: getAllProducts,
    });
};

export const useAddProduct = () => {
    const queryClient = useQueryClient();
    const { resetPagination } = useInventoryStore();
    return useMutation({
        mutationKey: ["products", "paginated"],
        mutationFn: (product: Product) => addProduct(product),
        onSuccess: () => {
            resetPagination();
            queryClient.invalidateQueries({
                queryKey: ["products", "paginated"]
            });
            queryClient.invalidateQueries({
                queryKey: ["productStats"]
            })

        }
    })
}

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ["products", "paginated"],
        mutationFn: ({ id, updates }: { id: string, updates: Product }) => updateProduct({ id, updates }),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["products", "paginated"]
            })
            queryClient.invalidateQueries({
                queryKey: ["productStats"]
            })
        }
    })
}

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();
    const { resetPagination } = useInventoryStore()
    return useMutation({
        mutationKey: ["products", "paginated"],
        mutationFn: (id: string) => deleteProduct(id),
        onSuccess: () => {
            resetPagination();
            queryClient.invalidateQueries({
                queryKey: ["products", "paginated"]
            })
            queryClient.invalidateQueries({
                queryKey: ["productStats"]
            })
        }
    })
}
