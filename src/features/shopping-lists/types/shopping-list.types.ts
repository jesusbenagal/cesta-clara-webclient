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

export type CreateShoppingListPayload = {
  name: string;
  description?: string;
  postalCode?: string;
};
