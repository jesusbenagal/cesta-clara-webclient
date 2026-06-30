import { apiClient } from "@/shared/api/api-client";

import type {
  ProductPriceTimelineParams,
  ProductPriceTimelineResponse,
} from "../types/price-tracking.types";

function buildProductTimelineQuery(params: ProductPriceTimelineParams) {
  const searchParams = new URLSearchParams();

  if (params.postalCode) {
    searchParams.set("postalCode", params.postalCode);
  }

  if (params.days) {
    searchParams.set("days", String(params.days));
  }

  return searchParams.toString();
}

export function getProductPriceTimeline(
  productId: string,
  params: ProductPriceTimelineParams = {},
) {
  const query = buildProductTimelineQuery(params);

  return apiClient<ProductPriceTimelineResponse>(
    `/price-tracking/products/${productId}/timeline${query ? `?${query}` : ""}`,
  );
}
