import { apiClient } from "@/shared/api/api-client";

import type {
  ProductListItem,
  ProductsSearchParams,
  ProductsSearchResult,
} from "../types/product.types";

type RawProductsResponse =
  | ProductListItem[]
  | {
      data?: ProductListItem[];
      items?: ProductListItem[];
      total?: number;
      page?: number;
      limit?: number;
      totalPages?: number;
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
  searchParams.set("limit", String(params.limit ?? 12));

  return searchParams.toString();
}

function normalizeProductsResponse(
  response: RawProductsResponse,
  params: ProductsSearchParams,
): ProductsSearchResult {
  const page = params.page ?? 1;
  const limit = params.limit ?? 12;

  if (Array.isArray(response)) {
    return {
      data: response,
      total: response.length,
      page,
      limit,
      totalPages: 1,
    };
  }

  const data = response.data ?? response.items ?? [];
  const total = response.total ?? data.length;

  return {
    data,
    total,
    page: response.page ?? page,
    limit: response.limit ?? limit,
    totalPages: response.totalPages ?? Math.max(1, Math.ceil(total / limit)),
  };
}

export async function searchProducts(params: ProductsSearchParams) {
  const query = buildProductsQuery(params);

  const response = await apiClient<RawProductsResponse>(`/products?${query}`);

  return normalizeProductsResponse(response, params);
}
