import { useQuery } from "@tanstack/react-query";

import type { ProductsSearchParams } from "../types/product.types";
import { getProduct, searchProducts } from "./products.api";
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

export function useProduct(productId: string) {
  return useQuery({
    queryKey: productsKeys.detail(productId),
    queryFn: () => getProduct(productId),
    enabled: Boolean(productId),
  });
}
