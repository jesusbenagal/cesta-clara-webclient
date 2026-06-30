import { apiClient } from "@/shared/api/api-client";

import type {
  CreateShoppingListPayload,
  ShoppingListListItem,
} from "../types/shopping-list.types";

export function getShoppingLists() {
  return apiClient<ShoppingListListItem[]>("/shopping-lists");
}

export function createShoppingList(payload: CreateShoppingListPayload) {
  return apiClient<ShoppingListListItem>("/shopping-lists", {
    method: "POST",
    body: payload,
  });
}
