import type { ProductsSearchParams } from "../types/product.types";

export const productsKeys = {
  all: ["products"] as const,
  search: (params: ProductsSearchParams) =>
    [...productsKeys.all, "search", params] as const,
  detail: (productId: string) =>
    [...productsKeys.all, "detail", productId] as const,
};
