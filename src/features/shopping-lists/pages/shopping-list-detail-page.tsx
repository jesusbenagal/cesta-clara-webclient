import {
  ArrowLeft,
  CheckCheck,
  RefreshCcw,
  ShoppingBasket,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import {
  useClearCheckedShoppingListItems,
  useDeleteShoppingListItem,
  useRefreshShoppingListPrices,
  useShoppingList,
  useUpdateShoppingListItem,
} from "../api/shopping-lists.queries";
import { AddProductToShoppingListDialog } from "../components/add-product-to-shopping-list-dialog";
import { ShoppingListItemRow } from "../components/shopping-list-item-row";
import { ShoppingListTotalsCard } from "../components/shopping-list-totals-card";
import { EditShoppingListDialog } from "../components/edit-shopping-list-dialog";
import { ShoppingListActionsMenu } from "../components/shopping-list-actions-menu";
import type { ShoppingListItem } from "../types/shopping-list.types";

function ShoppingListDetailSkeleton() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-9 w-52 rounded-2xl" />
        <Skeleton className="h-5 w-80 rounded-2xl" />
      </div>

      <Skeleton className="h-32 rounded-3xl" />

      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-32 rounded-3xl" />
        ))}
      </div>
    </section>
  );
}

function EmptyShoppingListItems({
  shoppingListId,
  postalCode,
}: {
  shoppingListId: string;
  postalCode?: string | null;
}) {
  return (
    <Card className="rounded-3xl border-dashed shadow-sm">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
          <ShoppingBasket className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          Esta lista está vacía
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Añade productos del catálogo para empezar a preparar tu compra.
        </p>

        <div className="mt-6">
          <AddProductToShoppingListDialog
            shoppingListId={shoppingListId}
            postalCode={postalCode}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export function ShoppingListDetailPage() {
  const { id } = useParams<{ id: string }>();
  const shoppingListId = id ?? "";

  const shoppingListQuery = useShoppingList(shoppingListId);
  const updateItemMutation = useUpdateShoppingListItem(shoppingListId);
  const deleteItemMutation = useDeleteShoppingListItem(shoppingListId);
  const refreshPricesMutation = useRefreshShoppingListPrices(shoppingListId);
  const clearCheckedItemsMutation =
    useClearCheckedShoppingListItems(shoppingListId);

  const isMutating =
    updateItemMutation.isPending ||
    deleteItemMutation.isPending ||
    refreshPricesMutation.isPending ||
    clearCheckedItemsMutation.isPending;

  async function handleToggleChecked(item: ShoppingListItem) {
    try {
      await updateItemMutation.mutateAsync({
        itemId: item.id,
        payload: {
          checked: !item.checked,
        },
      });
    } catch {
      toast.error("No se pudo actualizar el producto");
    }
  }

  async function handleChangeQuantity(
    item: ShoppingListItem,
    quantity: number,
  ) {
    if (quantity < 1) {
      return;
    }

    try {
      await updateItemMutation.mutateAsync({
        itemId: item.id,
        payload: {
          quantity,
        },
      });
    } catch {
      toast.error("No se pudo cambiar la cantidad");
    }
  }

  async function handleDeleteItem(item: ShoppingListItem) {
    try {
      await deleteItemMutation.mutateAsync(item.id);
      toast.success("Producto eliminado");
    } catch {
      toast.error("No se pudo eliminar el producto");
    }
  }

  async function handleRefreshPrices() {
    try {
      const result = await refreshPricesMutation.mutateAsync();

      if (result.changedItems.length > 0) {
        toast.success(
          `Precios actualizados: ${result.changedItems.length} cambios`,
        );
      } else {
        toast.success("Precios actualizados sin cambios");
      }
    } catch {
      toast.error("No se pudieron refrescar los precios");
    }
  }

  async function handleClearCheckedItems() {
    try {
      const result = await clearCheckedItemsMutation.mutateAsync();

      if (result.deletedCount === 0) {
        toast.info("No hay productos comprados para limpiar");
      } else {
        toast.success(`${result.deletedCount} productos eliminados`);
      }
    } catch {
      toast.error("No se pudieron limpiar los productos comprados");
    }
  }

  if (shoppingListQuery.isLoading) {
    return <ShoppingListDetailSkeleton />;
  }

  if (shoppingListQuery.isError || !shoppingListQuery.data) {
    return (
      <section className="space-y-6">
        <Button asChild variant="ghost" className="rounded-2xl">
          <Link to="/shopping-lists">
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>
        </Button>

        <Card className="rounded-3xl border-destructive/30 shadow-sm">
          <CardContent className="p-6">
            <h1 className="font-semibold">No se pudo cargar la lista</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que exista y que el backend esté arrancado.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  const shoppingList = shoppingListQuery.data;
  const pendingItems = shoppingList.items.filter((item) => !item.checked);
  const checkedItems = shoppingList.items.filter((item) => item.checked);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4">
        <Button asChild variant="ghost" className="w-fit rounded-2xl">
          <Link to="/shopping-lists">
            <ArrowLeft className="h-4 w-4" />
            Volver a listas
          </Link>
        </Button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
              Lista
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {shoppingList.name}
            </h1>

            {shoppingList.description ? (
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {shoppingList.description}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <AddProductToShoppingListDialog
              shoppingListId={shoppingList.id}
              postalCode={shoppingList.postalCode}
            />

            <EditShoppingListDialog
              shoppingListId={shoppingList.id}
              name={shoppingList.name}
              description={shoppingList.description}
            />

            <Button
              type="button"
              variant="outline"
              className="rounded-2xl"
              disabled={isMutating}
              onClick={handleRefreshPrices}
            >
              <RefreshCcw className="h-4 w-4" />
              Refrescar precios
            </Button>

            <Button
              type="button"
              variant="outline"
              className="rounded-2xl"
              disabled={isMutating}
              onClick={handleClearCheckedItems}
            >
              <CheckCheck className="h-4 w-4" />
              Limpiar comprados
            </Button>

            <ShoppingListActionsMenu shoppingList={shoppingList} />
          </div>
        </div>
      </div>

      <ShoppingListTotalsCard items={shoppingList.items} />

      {shoppingList.items.length === 0 ? (
        <EmptyShoppingListItems
          shoppingListId={shoppingList.id}
          postalCode={shoppingList.postalCode}
        />
      ) : null}

      {pendingItems.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Pendientes</h2>
            <span className="text-sm text-muted-foreground">
              {pendingItems.length}
            </span>
          </div>

          <div className="space-y-3">
            {pendingItems.map((item) => (
              <ShoppingListItemRow
                key={item.id}
                item={item}
                disabled={isMutating}
                onToggleChecked={handleToggleChecked}
                onChangeQuantity={handleChangeQuantity}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        </div>
      ) : null}

      {checkedItems.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pt-2">
            <h2 className="text-lg font-semibold tracking-tight">Comprados</h2>
            <span className="text-sm text-muted-foreground">
              {checkedItems.length}
            </span>
          </div>

          <div className="space-y-3">
            {checkedItems.map((item) => (
              <ShoppingListItemRow
                key={item.id}
                item={item}
                disabled={isMutating}
                onToggleChecked={handleToggleChecked}
                onChangeQuantity={handleChangeQuantity}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
