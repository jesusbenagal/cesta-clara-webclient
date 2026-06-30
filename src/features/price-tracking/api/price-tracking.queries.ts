import { useQuery } from "@tanstack/react-query";

import type { ProductPriceTimelineParams } from "../types/price-tracking.types";
import { getProductPriceTimeline } from "./price-tracking.api";
import { priceTrackingKeys } from "./price-tracking.keys";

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
