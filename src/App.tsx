import { QueryClient, QueryClientProvider, useIsFetching, useIsMutating } from "@tanstack/react-query";
import Header from "./sections/Header";
import DashboardStats from "./sections/DashboardStats";
import ProductsSearch from "./sections/ProductsSearch";
import ProductsGrid from "./sections/ProductsGrid";
import Pagination from "./sections/Pagination";
import LoadingSpinner from "./components/LoadingSpinner";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

const queryClient = new QueryClient();

function InnerApp() {
  const isFetching = useIsFetching({
    predicate: (query) => query.queryKey[0] !== "products" && query.queryKey[1] !== "paginated"
  });
  const isMutating = useIsMutating({
    predicate: (mutation) => mutation.options.mutationKey?.[0] !== "products" && mutation.options.mutationKey?.[1] !== "paginated"
  });
  const globalLoading = isFetching + isMutating > 0;

  return (
    <div className="bg-gray-50 min-h-screen h-full px-4">
      {globalLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <LoadingSpinner message="Loading..." />
        </div>
      )}
      <Header />
      <main className="max-w-7xl mx-auto">
        <DashboardStats />
        <ProductsSearch />
        <ProductsGrid />
        <Pagination />
      </main>
    </div>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <InnerApp />
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  );
}

export default App;