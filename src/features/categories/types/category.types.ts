export type CategoryListItem = {
  id: string;
  externalId: string;
  name: string;
  parentExternalId: string | null;
  level: number;
  sortOrder: number | null;
  isActive: boolean;
  postalCode: string;
  lastSeenAt: string | null;
  updatedAt: string;
};

export type CategoryTreeItem = CategoryListItem & {
  children: CategoryTreeItem[];
};

export type CategoriesTreeParams = {
  postalCode?: string;
  activeOnly?: boolean;
};

export type CategoryProductsParams = {
  postalCode?: string;
  page?: number;
  limit?: number;
};
