import {
  CheckCircle2,
  Circle,
  Euro,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatMoney } from "@/shared/lib/format-money";

import type { ShoppingListItem } from "../types/shopping-list.types";
import { buildShoppingListDetailSummary } from "../lib/shopping-list-detail-summary";

type ShoppingListTotalsCardProps = {
  items: ShoppingListItem[];
};

export function ShoppingListTotalsCard({ items }: ShoppingListTotalsCardProps) {
  const summary = buildShoppingListDetailSummary(items);

  const priceDifferenceLabel =
    summary.priceDifference > 0
      ? `+${formatMoney(summary.priceDifference)}`
      : formatMoney(summary.priceDifference);

  return (
    <Card className="rounded-3xl shadow-sm">
      <CardContent className="grid gap-3 p-4 sm:grid-cols-4">
        <div className="rounded-2xl bg-muted/70 p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Circle className="h-4 w-4" />
            Pendientes
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {summary.pendingQuantity}
          </p>
        </div>

        <div className="rounded-2xl bg-muted/70 p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4" />
            Comprados
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {summary.checkedQuantity}
          </p>
        </div>

        <div className="rounded-2xl bg-accent/70 p-4">
          <div className="flex items-center gap-2 text-sm text-accent-foreground/80">
            <Euro className="h-4 w-4" />
            Total estimado
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {formatMoney(summary.totalCurrentPrice)}
          </p>
        </div>

        <div className="rounded-2xl bg-muted/70 p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {summary.priceDifference > 0 ? (
              <TrendingUp className="h-4 w-4 text-destructive" />
            ) : (
              <TrendingDown className="h-4 w-4 text-success" />
            )}
            Diferencia
          </div>
          <p
            className={
              summary.priceDifference > 0
                ? "mt-2 text-2xl font-semibold text-destructive"
                : "mt-2 text-2xl font-semibold text-success"
            }
          >
            {priceDifferenceLabel}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
