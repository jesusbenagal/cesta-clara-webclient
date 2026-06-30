export type ShoppingListStatus = "active" | "archived";

export type ShoppingListSummary = {
  totalItems?: number;
  checkedItems?: number;
  pendingItems?: number;

  totalQuantity?: number;
  checkedQuantity?: number;
  pendingQuantity?: number;

  totalPriceCents?: number;
  totalPrice?: number;

  totalCurrentPriceCents?: number;
  totalCurrentPrice?: number;

  checkedPriceCents?: number;
  checkedPrice?: number;

  pendingPriceCents?: number;
  pendingPrice?: number;

  priceDifferenceCents?: number;
  priceDifference?: number;

  [key: string]: unknown;
};

export type ShoppingListListItem = {
  id: string;
  name: string;
  description: string | null;
  status: ShoppingListStatus;
  postalCode: string | null;
  createdAt: string;
  updatedAt: string;
  summary: ShoppingListSummary;
};

export type ShoppingListItem = {
  id: string;
  shoppingListId: string;
  productId: string | null;
  nameSnapshot: string;
  priceSnapshotCents: number;
  priceSnapshot: number;
  currentPriceCents: number | null;
  currentPrice: number | null;
  quantity: number;
  checked: boolean;
  sortOrder: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ShoppingListDetail = {
  id: string;
  name: string;
  description: string | null;
  status: ShoppingListStatus;
  postalCode: string | null;
  createdAt: string;
  updatedAt: string;
  items: ShoppingListItem[];
  summary?: ShoppingListSummary;
};

export type CreateShoppingListPayload = {
  name: string;
  description?: string;
  postalCode?: string;
};

export type UpdateShoppingListPayload = {
  name?: string;
  description?: string;
};

export type DuplicateShoppingListPayload = {
  name?: string;
  resetChecked?: boolean;
};

export type AddShoppingListItemPayload = {
  productId: string;
  quantity?: number;
  notes?: string;
};

export type UpdateShoppingListItemPayload = {
  checked?: boolean;
  quantity?: number;
  notes?: string | null;
};

export type RefreshShoppingListPricesResponse = {
  shoppingListId: string;
  updatedItems: number;
  changedItems: unknown[];
  list: ShoppingListDetail;
};

export type ClearCheckedItemsResponse = {
  shoppingListId: string;
  deletedCount: number;
  deletedItems: {
    id: string;
    nameSnapshot: string;
  }[];
  list: ShoppingListDetail;
};

export type DeleteShoppingListResponse = {
  deleted: boolean;
  id: string;
};
