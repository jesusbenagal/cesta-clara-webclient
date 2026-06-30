import { useQuery } from "@tanstack/react-query";

import type { ProductsSearchParams } from "../types/product.types";
import { searchProducts } from "./products.api";
import { productsKeys } from "./products.keys";

type UseProductsSearchOptions = {
  enabled?: boolean;
};

export function useProductsSearch(
  params: ProductsSearchParams,
  options: UseProductsSearchOptions = {},
) {
  return useQuery({
    queryKey: productsKeys.search(params),
    queryFn: () => searchProducts(params),
    enabled: options.enabled ?? true,
  });
}
