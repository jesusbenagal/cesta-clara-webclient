import { useQuery } from "@tanstack/react-query";

import type {
  PriceTrackingQueryParams,
  ProductPriceTimelineParams,
} from "../types/price-tracking.types";
import {
  getPriceChanges,
  getPriceTrackingSummary,
  getProductPriceTimeline,
  type PriceChangesKind,
} from "./price-tracking.api";
import { priceTrackingKeys } from "./price-tracking.keys";

export function usePriceChanges(
  kind: PriceChangesKind,
  params: PriceTrackingQueryParams = {},
) {
  return useQuery({
    queryKey: priceTrackingKeys.changes(kind, params),
    queryFn: () => getPriceChanges(kind, params),
  });
}

export function usePriceTrackingSummary(params: PriceTrackingQueryParams = {}) {
  return useQuery({
    queryKey: priceTrackingKeys.summary(params),
    queryFn: () => getPriceTrackingSummary(params),
  });
}

export function useProductPriceTimeline(
  productId: string,
  params: ProductPriceTimelineParams = {},
) {
  return useQuery({
    queryKey: priceTrackingKeys.productTimeline(productId, params),
    queryFn: () => getProductPriceTimeline(productId, params),
    enabled: Boolean(productId),
  });
}
