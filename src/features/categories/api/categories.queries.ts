import { useQuery } from "@tanstack/react-query";

import type {
  CategoriesTreeParams,
  CategoryProductsParams,
} from "../types/category.types";
import { getCategoriesTree, getCategoryProducts } from "./categories.api";
import { categoriesKeys } from "./categories.keys";

export function useCategoriesTree(params: CategoriesTreeParams = {}) {
  return useQuery({
    queryKey: categoriesKeys.tree(params),
    queryFn: () => getCategoriesTree(params),
  });
}

export function useCategoryProducts(
  categoryId: string | null,
  params: CategoryProductsParams = {},
) {
  return useQuery({
    queryKey: categoriesKeys.products(categoryId ?? "", params),
    queryFn: () => getCategoryProducts(categoryId!, params),
    enabled: Boolean(categoryId),
  });
}
