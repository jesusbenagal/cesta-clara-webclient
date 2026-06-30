export type ProductListItem = {
  id: string;
  externalId: string;
  name: string;
  displayName: string | null;
  thumbnailUrl: string | null;

  priceCents: number;
  price: number;

  unitPriceCents: number | null;
  unitPrice: number | null;
  unitName: string | null;

  categoryId?: string | null;
  categoryName?: string | null;

  postalCode?: string | null;
  isActive?: boolean;

  [key: string]: unknown;
};

export type ProductDetail = ProductListItem & {
  currency?: string | null;
  updatedAt?: string;
  lastSeenAt?: string | null;
  rawData?: unknown;
};

export type ProductsSearchParams = {
  search?: string;
  postalCode?: string;
  page?: number;
  limit?: number;
};

export type ProductsSearchResult = {
  data: ProductListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
