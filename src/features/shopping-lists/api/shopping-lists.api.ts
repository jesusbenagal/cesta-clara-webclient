import { apiClient } from "@/shared/api/api-client";

import type {
  AddShoppingListItemPayload,
  ClearCheckedItemsResponse,
  CreateShoppingListPayload,
  RefreshShoppingListPricesResponse,
  ShoppingListDetail,
  ShoppingListItem,
  ShoppingListListItem,
  UpdateShoppingListItemPayload,
} from "../types/shopping-list.types";

export function getShoppingLists() {
  return apiClient<ShoppingListListItem[]>("/shopping-lists");
}

export function getShoppingList(id: string) {
  return apiClient<ShoppingListDetail>(`/shopping-lists/${id}`);
}

export function createShoppingList(payload: CreateShoppingListPayload) {
  return apiClient<ShoppingListListItem>("/shopping-lists", {
    method: "POST",
    body: payload,
  });
}

export function addShoppingListItem(
  shoppingListId: string,
  payload: AddShoppingListItemPayload,
) {
  return apiClient<ShoppingListItem>(
    `/shopping-lists/${shoppingListId}/items`,
    {
      method: "POST",
      body: payload,
    },
  );
}

export function updateShoppingListItem(
  shoppingListId: string,
  itemId: string,
  payload: UpdateShoppingListItemPayload,
) {
  return apiClient<ShoppingListItem>(
    `/shopping-lists/${shoppingListId}/items/${itemId}`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}

export function deleteShoppingListItem(shoppingListId: string, itemId: string) {
  return apiClient<{ deleted: boolean; id: string }>(
    `/shopping-lists/${shoppingListId}/items/${itemId}`,
    {
      method: "DELETE",
    },
  );
}

export function refreshShoppingListPrices(shoppingListId: string) {
  return apiClient<RefreshShoppingListPricesResponse>(
    `/shopping-lists/${shoppingListId}/refresh-prices`,
    {
      method: "POST",
    },
  );
}

export function clearCheckedShoppingListItems(shoppingListId: string) {
  return apiClient<ClearCheckedItemsResponse>(
    `/shopping-lists/${shoppingListId}/checked-items`,
    {
      method: "DELETE",
    },
  );
}
