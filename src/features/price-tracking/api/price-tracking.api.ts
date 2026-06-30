import { apiClient } from "@/shared/api/api-client";

import type {
  PriceChangesResponse,
  PriceTrackingQueryParams,
  PriceTrackingSummaryResponse,
  ProductPriceTimelineParams,
  ProductPriceTimelineResponse,
} from "../types/price-tracking.types";

export type PriceChangesKind = "changes" | "increases" | "decreases";

function buildPriceTrackingQuery(params: PriceTrackingQueryParams) {
  const searchParams = new URLSearchParams();

  if (params.postalCode) {
    searchParams.set("postalCode", params.postalCode);
  }

  if (params.days) {
    searchParams.set("days", String(params.days));
  }

  if (params.limit) {
    searchParams.set("limit", String(params.limit));
  }

  return searchParams.toString();
}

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

export function getPriceChanges(
  kind: PriceChangesKind,
  params: PriceTrackingQueryParams = {},
) {
  const query = buildPriceTrackingQuery(params);

  return apiClient<PriceChangesResponse>(
    `/price-tracking/${kind}${query ? `?${query}` : ""}`,
  );
}

export function getPriceTrackingSummary(params: PriceTrackingQueryParams = {}) {
  const query = buildPriceTrackingQuery(params);

  return apiClient<PriceTrackingSummaryResponse>(
    `/price-tracking/summary${query ? `?${query}` : ""}`,
  );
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
