import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type {
  AddShoppingListItemPayload,
  CreateShoppingListPayload,
  UpdateShoppingListItemPayload,
} from "../types/shopping-list.types";
import {
  addShoppingListItem,
  clearCheckedShoppingListItems,
  createShoppingList,
  deleteShoppingListItem,
  getShoppingList,
  getShoppingLists,
  refreshShoppingListPrices,
  updateShoppingListItem,
} from "./shopping-lists.api";
import { shoppingListsKeys } from "./shopping-lists.keys";

export function useShoppingLists() {
  return useQuery({
    queryKey: shoppingListsKeys.lists(),
    queryFn: getShoppingLists,
  });
}

export function useShoppingList(id: string) {
  return useQuery({
    queryKey: shoppingListsKeys.detail(id),
    queryFn: () => getShoppingList(id),
    enabled: Boolean(id),
  });
}

export function useCreateShoppingList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateShoppingListPayload) =>
      createShoppingList(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: shoppingListsKeys.lists(),
      });
    },
  });
}

export function useAddShoppingListItem(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddShoppingListItemPayload) =>
      addShoppingListItem(shoppingListId, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.detail(shoppingListId),
        }),
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.lists(),
        }),
      ]);
    },
  });
}

export function useUpdateShoppingListItem(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: string;
      payload: UpdateShoppingListItemPayload;
    }) => updateShoppingListItem(shoppingListId, itemId, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.detail(shoppingListId),
        }),
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.lists(),
        }),
      ]);
    },
  });
}

export function useDeleteShoppingListItem(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) =>
      deleteShoppingListItem(shoppingListId, itemId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.detail(shoppingListId),
        }),
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.lists(),
        }),
      ]);
    },
  });
}

export function useRefreshShoppingListPrices(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => refreshShoppingListPrices(shoppingListId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.detail(shoppingListId),
        }),
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.lists(),
        }),
      ]);
    },
  });
}

export function useClearCheckedShoppingListItems(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => clearCheckedShoppingListItems(shoppingListId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.detail(shoppingListId),
        }),
        queryClient.invalidateQueries({
          queryKey: shoppingListsKeys.lists(),
        }),
      ]);
    },
  });
}
