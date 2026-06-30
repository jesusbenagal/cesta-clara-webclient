import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/shared/lib/format-money";

import type { ShoppingListItem } from "../types/shopping-list.types";

type ShoppingListItemRowProps = {
  item: ShoppingListItem;
  disabled?: boolean;
  onToggleChecked: (item: ShoppingListItem) => void;
  onChangeQuantity: (item: ShoppingListItem, quantity: number) => void;
  onDelete: (item: ShoppingListItem) => void;
};

export function ShoppingListItemRow({
  item,
  disabled,
  onToggleChecked,
  onChangeQuantity,
  onDelete,
}: ShoppingListItemRowProps) {
  const currentPrice = item.currentPrice ?? item.priceSnapshot;
  const totalPrice = currentPrice * item.quantity;

  const hasPriceChanged =
    item.currentPrice !== null && item.currentPrice !== item.priceSnapshot;

  const priceDifference =
    item.currentPrice === null ? 0 : item.currentPrice - item.priceSnapshot;

  return (
    <Card
      className={cn(
        "rounded-3xl shadow-sm transition",
        item.checked && "bg-card/60 opacity-70",
      )}
    >
      <CardContent className="flex gap-4 p-4">
        <Checkbox
          checked={item.checked}
          disabled={disabled}
          onCheckedChange={() => onToggleChecked(item)}
          className="mt-1 h-6 w-6 rounded-lg"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={cn(
                  "font-semibold tracking-tight",
                  item.checked && "text-muted-foreground line-through",
                )}
              >
                {item.nameSnapshot}
              </h3>

              {item.notes ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.notes}
                </p>
              ) : null}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              className="h-9 w-9 shrink-0 rounded-2xl text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(item)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={disabled || item.quantity <= 1}
                className="h-9 w-9 rounded-2xl"
                onClick={() => onChangeQuantity(item, item.quantity - 1)}
              >
                <Minus className="h-4 w-4" />
              </Button>

              <span className="min-w-8 text-center font-semibold">
                {item.quantity}
              </span>

              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={disabled}
                className="h-9 w-9 rounded-2xl"
                onClick={() => onChangeQuantity(item, item.quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-sm text-muted-foreground">
                {formatMoney(currentPrice)} / ud.
              </p>

              <p className="text-lg font-semibold">{formatMoney(totalPrice)}</p>

              {hasPriceChanged ? (
                <p
                  className={
                    priceDifference > 0
                      ? "text-xs font-medium text-destructive"
                      : "text-xs font-medium text-success"
                  }
                >
                  {priceDifference > 0 ? "+" : ""}
                  {formatMoney(priceDifference)} desde que se añadió
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
