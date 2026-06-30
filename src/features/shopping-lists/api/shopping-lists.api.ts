import { apiClient } from "@/shared/api/api-client";

import type {
  AddShoppingListItemPayload,
  ClearCheckedItemsResponse,
  CreateShoppingListPayload,
  DeleteShoppingListResponse,
  DuplicateShoppingListPayload,
  RefreshShoppingListPricesResponse,
  ShoppingListDetail,
  ShoppingListItem,
  ShoppingListListItem,
  UpdateShoppingListItemPayload,
  UpdateShoppingListPayload,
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

export function updateShoppingList(
  shoppingListId: string,
  payload: UpdateShoppingListPayload,
) {
  return apiClient<ShoppingListDetail>(`/shopping-lists/${shoppingListId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function duplicateShoppingList(
  shoppingListId: string,
  payload: DuplicateShoppingListPayload = {},
) {
  return apiClient<ShoppingListDetail>(
    `/shopping-lists/${shoppingListId}/duplicate`,
    {
      method: "POST",
      body: payload,
    },
  );
}

export function archiveShoppingList(shoppingListId: string) {
  return apiClient<ShoppingListDetail>(
    `/shopping-lists/${shoppingListId}/archive`,
    {
      method: "POST",
    },
  );
}

export function restoreShoppingList(shoppingListId: string) {
  return apiClient<ShoppingListDetail>(
    `/shopping-lists/${shoppingListId}/restore`,
    {
      method: "POST",
    },
  );
}

export function deleteShoppingList(shoppingListId: string) {
  return apiClient<DeleteShoppingListResponse>(
    `/shopping-lists/${shoppingListId}`,
    {
      method: "DELETE",
    },
  );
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
