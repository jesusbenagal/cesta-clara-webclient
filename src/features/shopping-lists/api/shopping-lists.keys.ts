export const shoppingListsKeys = {
  all: ["shopping-lists"] as const,
  lists: () => [...shoppingListsKeys.all, "list"] as const,
  detail: (id: string) => [...shoppingListsKeys.all, "detail", id] as const,
};
