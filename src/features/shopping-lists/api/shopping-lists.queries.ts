import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { CreateShoppingListPayload } from "../types/shopping-list.types";
import { createShoppingList, getShoppingLists } from "./shopping-lists.api";
import { shoppingListsKeys } from "./shopping-lists.keys";

export function useShoppingLists() {
  return useQuery({
    queryKey: shoppingListsKeys.lists(),
    queryFn: getShoppingLists,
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
