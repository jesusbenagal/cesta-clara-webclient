import { AlertCircle, ListChecks } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useShoppingLists } from "../api/shopping-lists.queries";
import { CreateShoppingListDialog } from "../components/create-shopping-list-dialog";
import { ShoppingListCard } from "../components/shopping-list-card";

function ShoppingListsSkeleton() {
  return (
    <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="h-full rounded-3xl">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-2xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>

            <Skeleton className="h-10 rounded-2xl" />

            <div className="grid grid-cols-3 gap-2">
              <Skeleton className="h-16 rounded-2xl" />
              <Skeleton className="h-16 rounded-2xl" />
              <Skeleton className="h-16 rounded-2xl" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function EmptyShoppingLists() {
  return (
    <Card className="rounded-3xl border-dashed shadow-sm">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
          <ListChecks className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          Todavía no tienes listas
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Crea tu primera lista para empezar a añadir productos y controlar el
          total estimado de tu compra.
        </p>

        <div className="mt-6">
          <CreateShoppingListDialog />
        </div>
      </CardContent>
    </Card>
  );
}

function ShoppingListsError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="rounded-3xl border-destructive/30 shadow-sm">
      <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold">No se pudieron cargar las listas</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que el backend esté arrancado y que VITE_API_BASE_URL
              apunte a tu API.
            </p>
          </div>
        </div>

        <Button variant="outline" className="rounded-2xl" onClick={onRetry}>
          Reintentar
        </Button>
      </CardContent>
    </Card>
  );
}

export function ShoppingListsPage() {
  const shoppingListsQuery = useShoppingLists();

  const activeLists =
    shoppingListsQuery.data?.filter((list) => list.status === "active") ?? [];

  const archivedLists =
    shoppingListsQuery.data?.filter((list) => list.status === "archived") ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            MVP
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Listas de la compra
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Crea listas, controla pendientes y revisa el total estimado antes de
            ir a comprar.
          </p>
        </div>

        <CreateShoppingListDialog />
      </div>

      {shoppingListsQuery.isLoading ? <ShoppingListsSkeleton /> : null}

      {shoppingListsQuery.isError ? (
        <ShoppingListsError onRetry={() => void shoppingListsQuery.refetch()} />
      ) : null}

      {shoppingListsQuery.isSuccess && shoppingListsQuery.data.length === 0 ? (
        <EmptyShoppingLists />
      ) : null}

      {shoppingListsQuery.isSuccess && activeLists.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Activas</h2>
            <span className="text-sm text-muted-foreground">
              {activeLists.length}
            </span>
          </div>

          <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
            {activeLists.map((shoppingList) => (
              <ShoppingListCard
                key={shoppingList.id}
                shoppingList={shoppingList}
              />
            ))}
          </div>
        </div>
      ) : null}

      {shoppingListsQuery.isSuccess && archivedLists.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between pt-2">
            <h2 className="text-lg font-semibold tracking-tight">Archivadas</h2>
            <span className="text-sm text-muted-foreground">
              {archivedLists.length}
            </span>
          </div>

          <div className="grid auto-rows-fr gap-4 md:grid-cols-2">
            {archivedLists.map((shoppingList) => (
              <ShoppingListCard
                key={shoppingList.id}
                shoppingList={shoppingList}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
