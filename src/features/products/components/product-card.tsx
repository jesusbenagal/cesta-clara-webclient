import { ImageOff, ShoppingBasket } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatMoney } from "@/shared/lib/format-money";

import type { ProductListItem } from "../types/product.types";

type ProductCardProps = {
  product: ProductListItem;
};

function getProductTitle(product: ProductListItem) {
  return product.displayName || product.name;
}

function getProductPrice(product: ProductListItem) {
  return product.price ?? product.priceCents / 100;
}

export function ProductCard({ product }: ProductCardProps) {
  const title = getProductTitle(product);
  const price = getProductPrice(product);

  return (
    <Link to={`/products/${product.id}`} className="block h-full">
      <Card className="group h-full rounded-3xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <CardContent className="flex h-full flex-col p-4">
          <div className="flex gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-muted">
              {product.thumbnailUrl ? (
                <img
                  src={product.thumbnailUrl}
                  alt={title}
                  className="h-full w-full object-cover transition group-hover:scale-105"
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

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="bg-card text-sm">
                  {formatMoney(price)}
                </Badge>

                {product.unitPrice !== null &&
                product.unitPrice !== undefined ? (
                  <span className="text-xs text-muted-foreground">
                    {formatMoney(product.unitPrice)}
                    {product.unitName ? ` / ${product.unitName}` : ""}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-1 flex-col justify-end gap-3">
            {product.categoryName ? (
              <p className="line-clamp-1 text-xs text-muted-foreground">
                {product.categoryName}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">Catálogo</p>
            )}

            <div className="flex items-center justify-between border-t pt-3">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ShoppingBasket className="h-3.5 w-3.5" />
                Ver detalle
              </span>

              {product.isActive === false ? (
                <Badge variant="outline" className="text-muted-foreground">
                  Inactivo
                </Badge>
              ) : (
                <Badge variant="secondary">Activo</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
