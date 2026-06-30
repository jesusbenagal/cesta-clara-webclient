import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Archive, ChevronRight, Euro, ListChecks, MapPin } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/shared/lib/format-money";

import {
  getCheckedItems,
  getPendingItems,
  getPriceDifference,
  getTotalItems,
  getTotalPrice,
} from "../lib/shopping-list-summary";
import type { ShoppingListListItem } from "../types/shopping-list.types";

type ShoppingListCardProps = {
  shoppingList: ShoppingListListItem;
};

export function ShoppingListCard({ shoppingList }: ShoppingListCardProps) {
  const totalItems = getTotalItems(shoppingList.summary);
  const checkedItems = getCheckedItems(shoppingList.summary);
  const pendingItems = getPendingItems(shoppingList.summary);
  const totalPrice = getTotalPrice(shoppingList.summary);
  const priceDifference = getPriceDifference(shoppingList.summary);

  const isArchived = shoppingList.status === "archived";
  const hasPriceDifference = priceDifference !== 0;

  return (
    <Link to={`/shopping-lists/${shoppingList.id}`} className="block h-full">
      <Card className="group h-full rounded-3xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <CardContent className="flex h-full flex-col p-5">
          <div className="flex h-full items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                  {isArchived ? (
                    <Archive className="h-5 w-5" />
                  ) : (
                    <ListChecks className="h-5 w-5" />
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-semibold tracking-tight">
                    {shoppingList.name}
                  </h2>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {shoppingList.postalCode ? (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {shoppingList.postalCode}
                      </span>
                    ) : null}

                    <span>
                      Actualizada{" "}
                      {formatDistanceToNow(new Date(shoppingList.updatedAt), {
                        addSuffix: true,
                        locale: es,
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <p
                className={cn(
                  "mb-4 min-h-10 line-clamp-2 text-sm text-muted-foreground",
                  !shoppingList.description && "invisible",
                )}
              >
                {shoppingList.description || "Sin descripción"}
              </p>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-2xl bg-muted/70 p-3">
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="mt-1 font-semibold">{totalItems}</p>
                </div>

                <div className="rounded-2xl bg-muted/70 p-3">
                  <p className="text-xs text-muted-foreground">Pendientes</p>
                  <p className="mt-1 font-semibold">{pendingItems}</p>
                </div>

                <div className="rounded-2xl bg-muted/70 p-3">
                  <p className="text-xs text-muted-foreground">Comprados</p>
                  <p className="mt-1 font-semibold">{checkedItems}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge variant={isArchived ? "outline" : "secondary"}>
                  {isArchived ? "Archivada" : "Activa"}
                </Badge>

                <Badge variant="outline" className="gap-1 bg-card">
                  <Euro className="h-3 w-3" />
                  Total {formatMoney(totalPrice)}
                </Badge>

                {hasPriceDifference ? (
                  <Badge
                    variant="outline"
                    className={
                      priceDifference > 0
                        ? "border-destructive/30 text-destructive"
                        : "border-success/30 text-success"
                    }
                  >
                    Dif. {priceDifference > 0 ? "+" : ""}
                    {formatMoney(priceDifference)}
                  </Badge>
                ) : null}
              </div>
            </div>

            <ChevronRight className="mt-2 h-5 w-5 shrink-0 text-muted-foreground transition group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
