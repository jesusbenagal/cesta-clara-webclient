import type {
  CategoriesTreeParams,
  CategoryProductsParams,
} from "../types/category.types";

export const categoriesKeys = {
  all: ["categories"] as const,
  tree: (params: CategoriesTreeParams) =>
    [...categoriesKeys.all, "tree", params] as const,
  products: (categoryId: string, params: CategoryProductsParams) =>
    [...categoriesKeys.all, "products", categoryId, params] as const,
};
