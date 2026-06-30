import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type {
  AddShoppingListItemPayload,
  CreateShoppingListPayload,
  DuplicateShoppingListPayload,
  UpdateShoppingListItemPayload,
  UpdateShoppingListPayload,
} from "../types/shopping-list.types";
import {
  addShoppingListItem,
  archiveShoppingList,
  clearCheckedShoppingListItems,
  createShoppingList,
  deleteShoppingList,
  deleteShoppingListItem,
  duplicateShoppingList,
  getShoppingList,
  getShoppingLists,
  refreshShoppingListPrices,
  restoreShoppingList,
  updateShoppingList,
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

export function useUpdateShoppingList(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateShoppingListPayload) =>
      updateShoppingList(shoppingListId, payload),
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

export function useDuplicateShoppingList(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DuplicateShoppingListPayload = {}) =>
      duplicateShoppingList(shoppingListId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: shoppingListsKeys.lists(),
      });
    },
  });
}

export function useArchiveShoppingList(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => archiveShoppingList(shoppingListId),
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

export function useRestoreShoppingList(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => restoreShoppingList(shoppingListId),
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

export function useDeleteShoppingList(shoppingListId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteShoppingList(shoppingListId),
    onSuccess: async () => {
      queryClient.removeQueries({
        queryKey: shoppingListsKeys.detail(shoppingListId),
      });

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
