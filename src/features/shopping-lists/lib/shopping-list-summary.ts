import type { ShoppingListSummary } from "../types/shopping-list.types";

function getNumber(
  summary: ShoppingListSummary | null | undefined,
  keys: string[],
  fallback = 0,
): number {
  if (!summary) {
    return fallback;
  }

  for (const key of keys) {
    const value = summary[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
  }

  return fallback;
}

export function getTotalItems(summary: ShoppingListSummary): number {
  return getNumber(summary, ["totalItems", "totalQuantity"]);
}

export function getPendingItems(summary: ShoppingListSummary): number {
  return getNumber(summary, ["pendingItems", "pendingQuantity"]);
}

export function getCheckedItems(summary: ShoppingListSummary): number {
  return getNumber(summary, ["checkedItems", "checkedQuantity"]);
}

export function getTotalPrice(summary: ShoppingListSummary): number {
  return getNumber(summary, ["totalCurrentPrice", "totalPrice"]);
}

export function getPriceDifference(summary: ShoppingListSummary): number {
  return getNumber(summary, ["priceDifference"]);
}
