export type PriceTrackingQueryParams = {
  postalCode?: string;
  days?: number;
  limit?: number;
};

export type PriceChangeItem = {
  productId: string;
  externalId: string;
  name: string;
  displayName: string | null;
  thumbnailUrl: string | null;
  postalCode: string;

  previousPriceCents: number;
  currentPriceCents: number;
  differenceCents: number;

  previousPrice: number;
  currentPrice: number;
  difference: number;
  differencePercent: number | null;

  previousUnitPriceCents: number | null;
  currentUnitPriceCents: number | null;

  previousUnitPrice: number | null;
  currentUnitPrice: number | null;

  previousRecordedAt: string;
  recordedAt: string;
};

export type PriceChangesResponse = {
  postalCode: string;
  days: number;
  limit: number;
  total: number;
  data: PriceChangeItem[];
};

export type PriceTrackingSummaryResponse = {
  postalCode: string;
  days: number;
  totalChanges: number;
  totalIncreases: number;
  totalDecreases: number;
  totalDifferenceCents: number;
  totalDifference: number;
  totalAbsoluteDifferenceCents: number;
  totalAbsoluteDifference: number;
  biggestIncreases: PriceChangeItem[];
  biggestDecreases: PriceChangeItem[];
};

export type ProductPriceTimelinePoint = {
  recordedAt: string;
  priceCents: number;
  price: number;
  unitPriceCents: number | null;
  unitPrice: number | null;
  currency: string;
  source: string;
};

export type ProductPriceTimelineSummary = {
  firstPriceCents: number | null;
  firstPrice: number | null;
  firstRecordedAt?: string | null;

  lastPriceCents: number | null;
  lastPrice: number | null;
  lastRecordedAt?: string | null;

  minPriceCents: number | null;
  minPrice: number | null;

  maxPriceCents: number | null;
  maxPrice: number | null;

  differenceCents: number | null;
  difference: number | null;
  differencePercent: number | null;

  hasChanges: boolean;
};

export type ProductPriceTimelineProduct = {
  id: string;
  externalId: string;
  name: string;
  displayName: string | null;
  thumbnailUrl: string | null;

  currentPriceCents: number;
  currentPrice: number;

  currentUnitPriceCents: number | null;
  currentUnitPrice: number | null;

  unitName: string | null;
  currency: string;
  postalCode: string;
  updatedAt: string;
};

export type ProductPriceTimelineResponse = {
  product: ProductPriceTimelineProduct;
  days: number;
  totalPoints: number;
  points: ProductPriceTimelinePoint[];
  summary: ProductPriceTimelineSummary;
};

export type ProductPriceTimelineParams = {
  postalCode?: string;
  days?: number;
};
