import { apiClient } from "@/shared/api/api-client";
import type {
  ProductListItem,
  ProductsSearchResult,
} from "@/features/products/types/product.types";

import type {
  CategoriesTreeParams,
  CategoryProductsParams,
  CategoryTreeItem,
} from "../types/category.types";

type RawCategoryProductsResponse =
  | ProductListItem[]
  | {
      data?: ProductListItem[];
      items?: ProductListItem[];
      products?: ProductListItem[];
      total?: number;
      page?: number;
      limit?: number;
      totalPages?: number;
      pagination?: {
        total?: number;
        page?: number;
        limit?: number;
        totalPages?: number;
      };
    };

function buildCategoriesTreeQuery(params: CategoriesTreeParams) {
  const searchParams = new URLSearchParams();

  if (params.postalCode) {
    searchParams.set("postalCode", params.postalCode);
  }

  if (params.activeOnly !== undefined) {
    searchParams.set("activeOnly", String(params.activeOnly));
  }

  return searchParams.toString();
}

function buildCategoryProductsQuery(params: CategoryProductsParams) {
  const searchParams = new URLSearchParams();

  if (params.postalCode) {
    searchParams.set("postalCode", params.postalCode);
  }

  searchParams.set("page", String(params.page ?? 1));
  searchParams.set("limit", String(params.limit ?? 24));

  return searchParams.toString();
}

function normalizeCategoryProductsResponse(
  response: RawCategoryProductsResponse,
  params: CategoryProductsParams,
): ProductsSearchResult {
  const fallbackPage = params.page ?? 1;
  const fallbackLimit = params.limit ?? 24;

  if (Array.isArray(response)) {
    return {
      data: response,
      total: response.length,
      page: fallbackPage,
      limit: fallbackLimit,
      totalPages: 1,
    };
  }

  const data = response.data ?? response.items ?? response.products ?? [];
  const total = response.total ?? response.pagination?.total ?? data.length;
  const page = response.page ?? response.pagination?.page ?? fallbackPage;
  const limit = response.limit ?? response.pagination?.limit ?? fallbackLimit;

  return {
    data,
    total,
    page,
    limit,
    totalPages:
      response.totalPages ??
      response.pagination?.totalPages ??
      Math.max(1, Math.ceil(total / limit)),
  };
}

export function getCategoriesTree(params: CategoriesTreeParams = {}) {
  const query = buildCategoriesTreeQuery(params);

  return apiClient<CategoryTreeItem[]>(
    `/categories/tree${query ? `?${query}` : ""}`,
  );
}

export async function getCategoryProducts(
  categoryId: string,
  params: CategoryProductsParams = {},
) {
  const query = buildCategoryProductsQuery(params);

  const response = await apiClient<RawCategoryProductsResponse>(
    `/categories/${categoryId}/products${query ? `?${query}` : ""}`,
  );

  return normalizeCategoryProductsResponse(response, params);
}
