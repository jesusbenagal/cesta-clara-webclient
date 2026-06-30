import { apiClient } from "@/shared/api/api-client";

import type {
  ProductDetail,
  ProductListItem,
  ProductsSearchParams,
  ProductsSearchResult,
} from "../types/product.types";

type RawProductsResponse =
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

function buildProductsQuery(params: ProductsSearchParams) {
  const searchParams = new URLSearchParams();

  if (params.search) {
    searchParams.set("search", params.search);
  }

  if (params.postalCode) {
    searchParams.set("postalCode", params.postalCode);
  }

  searchParams.set("page", String(params.page ?? 1));
  searchParams.set("limit", String(params.limit ?? 24));

  return searchParams.toString();
}

function normalizeProductsResponse(
  response: RawProductsResponse,
  params: ProductsSearchParams,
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

export async function searchProducts(params: ProductsSearchParams) {
  const query = buildProductsQuery(params);

  const response = await apiClient<RawProductsResponse>(`/products?${query}`);

  return normalizeProductsResponse(response, params);
}

export function getProduct(productId: string) {
  return apiClient<ProductDetail>(`/products/${productId}`);
}
