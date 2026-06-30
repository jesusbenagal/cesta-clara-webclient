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

function getMoney(
  summary: ShoppingListSummary | null | undefined,
  euroKeys: string[],
  centsKeys: string[],
  fallback = 0,
): number {
  const euroValue = getNumber(summary, euroKeys, Number.NaN);

  if (Number.isFinite(euroValue)) {
    return euroValue;
  }

  const centsValue = getNumber(summary, centsKeys, Number.NaN);

  if (Number.isFinite(centsValue)) {
    return Number((centsValue / 100).toFixed(2));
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
  return getMoney(
    summary,
    [
      "totalCurrent",
      "totalCurrentPrice",
      "totalPrice",
      "currentTotalPrice",
      "totalEstimatedPrice",
      "estimatedTotalPrice",
      "totalSnapshot",
    ],
    [
      "totalCurrentCents",
      "totalCurrentPriceCents",
      "totalPriceCents",
      "currentTotalPriceCents",
      "totalEstimatedPriceCents",
      "estimatedTotalPriceCents",
      "totalSnapshotCents",
    ],
  );
}

export function getPriceDifference(summary: ShoppingListSummary): number {
  return getMoney(
    summary,
    [
      "difference",
      "priceDifference",
      "totalDifference",
      "currentPriceDifference",
    ],
    [
      "differenceCents",
      "priceDifferenceCents",
      "totalDifferenceCents",
      "currentPriceDifferenceCents",
    ],
  );
}
