import type { ShoppingListItem } from "../types/shopping-list.types";

export function buildShoppingListDetailSummary(items: ShoppingListItem[]) {
  const totalItems = items.length;
  const checkedItems = items.filter((item) => item.checked).length;
  const pendingItems = totalItems - checkedItems;

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const checkedQuantity = items
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.quantity, 0);

  const pendingQuantity = totalQuantity - checkedQuantity;

  const getItemCurrentPrice = (item: ShoppingListItem) =>
    item.currentPrice ?? item.priceSnapshot;

  const totalCurrentPrice = items.reduce(
    (sum, item) => sum + getItemCurrentPrice(item) * item.quantity,
    0,
  );

  const pendingCurrentPrice = items
    .filter((item) => !item.checked)
    .reduce((sum, item) => sum + getItemCurrentPrice(item) * item.quantity, 0);

  const checkedCurrentPrice = totalCurrentPrice - pendingCurrentPrice;

  const totalSnapshotPrice = items.reduce(
    (sum, item) => sum + item.priceSnapshot * item.quantity,
    0,
  );

  const priceDifference = totalCurrentPrice - totalSnapshotPrice;

  return {
    totalItems,
    checkedItems,
    pendingItems,
    totalQuantity,
    checkedQuantity,
    pendingQuantity,
    totalCurrentPrice,
    pendingCurrentPrice,
    checkedCurrentPrice,
    totalSnapshotPrice,
    priceDifference,
  };
}
