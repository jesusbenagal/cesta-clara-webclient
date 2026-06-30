import type {
  PriceTrackingQueryParams,
  ProductPriceTimelineParams,
} from "../types/price-tracking.types";
import type { PriceChangesKind } from "./price-tracking.api";

export const priceTrackingKeys = {
  all: ["price-tracking"] as const,

  changes: (kind: PriceChangesKind, params: PriceTrackingQueryParams) =>
    [...priceTrackingKeys.all, kind, params] as const,

  summary: (params: PriceTrackingQueryParams) =>
    [...priceTrackingKeys.all, "summary", params] as const,

  productTimeline: (productId: string, params: ProductPriceTimelineParams) =>
    [...priceTrackingKeys.all, "product-timeline", productId, params] as const,
};
