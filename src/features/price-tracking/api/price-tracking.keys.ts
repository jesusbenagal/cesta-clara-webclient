import type { ProductPriceTimelineParams } from "../types/price-tracking.types";

export const priceTrackingKeys = {
  all: ["price-tracking"] as const,
  productTimeline: (productId: string, params: ProductPriceTimelineParams) =>
    [...priceTrackingKeys.all, "product-timeline", productId, params] as const,
};
