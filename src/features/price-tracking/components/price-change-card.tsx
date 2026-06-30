import { ImageOff, TrendingDown, TrendingUp } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/shared/lib/format-money";

import type { PriceChangeItem } from "../types/price-tracking.types";

type PriceChangeCardProps = {
  change: PriceChangeItem;
};

function getProductTitle(change: PriceChangeItem) {
  return change.displayName || change.name;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function PriceChangeCard({ change }: PriceChangeCardProps) {
  const title = getProductTitle(change);
  const isIncrease = change.difference > 0;

  return (
    <Link to={`/products/${change.productId}`} className="block h-full">
      <Card className="group h-full rounded-3xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <CardContent className="flex h-full flex-col p-4">
          <div className="flex gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-white/70 p-2">
              {change.thumbnailUrl ? (
                <img
                  src={change.thumbnailUrl}
                  alt={title}
                  className="h-full w-full object-contain transition group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <ImageOff className="h-6 w-6 text-muted-foreground" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="line-clamp-2 font-semibold tracking-tight">
                {title}
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                Cambio registrado el {formatDate(change.recordedAt)}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="outline">
                  {formatMoney(change.previousPrice)}
                </Badge>

                <span className="text-sm text-muted-foreground">→</span>

                <Badge variant="outline">
                  {formatMoney(change.currentPrice)}
                </Badge>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-1 items-end justify-between border-t pt-3">
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold",
                isIncrease
                  ? "bg-destructive/10 text-destructive"
                  : "bg-secondary text-success",
              )}
            >
              {isIncrease ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}

              <span>
                {isIncrease ? "+" : ""}
                {formatMoney(change.difference)}
              </span>
            </div>

            {change.differencePercent !== null ? (
              <span
                className={cn(
                  "text-sm font-medium",
                  isIncrease ? "text-destructive" : "text-success",
                )}
              >
                {change.differencePercent > 0 ? "+" : ""}
                {change.differencePercent}%
              </span>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
