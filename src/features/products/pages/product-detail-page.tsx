import {
  ArrowLeft,
  CalendarClock,
  ImageOff,
  Package,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Link, useParams } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useProductPriceTimeline } from "@/features/price-tracking/api/price-tracking.queries";
import { ProductPriceTimelineChart } from "@/features/price-tracking/components/product-price-timeline-chart";
import { formatMoney } from "@/shared/lib/format-money";

import { useProduct } from "../api/products.queries";

const DEFAULT_POSTAL_CODE = "28001";

function getProductTitle(product: {
  displayName?: string | null;
  name: string;
}) {
  return product.displayName || product.name;
}

function getProductPrice(product: { price?: number; priceCents?: number }) {
  return product.price ?? (product.priceCents ?? 0) / 100;
}

function ProductDetailSkeleton() {
  return (
    <section className="space-y-6">
      <Skeleton className="h-10 w-40 rounded-2xl" />

      <Card className="rounded-3xl">
        <CardContent className="grid gap-6 p-6 md:grid-cols-[180px_1fr]">
          <Skeleton className="h-44 w-44 rounded-3xl" />

          <div className="space-y-4">
            <Skeleton className="h-8 w-2/3 rounded-2xl" />
            <Skeleton className="h-5 w-40 rounded-2xl" />
            <Skeleton className="h-16 w-48 rounded-3xl" />
          </div>
        </CardContent>
      </Card>

      <Skeleton className="h-72 rounded-3xl" />
    </section>
  );
}

function formatDate(value: string | null | undefined) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = id ?? "";

  const productQuery = useProduct(productId);

  const timelineQuery = useProductPriceTimeline(productId, {
    postalCode: DEFAULT_POSTAL_CODE,
    days: 365,
  });

  if (productQuery.isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <section className="space-y-6">
        <Button asChild variant="ghost" className="w-fit rounded-2xl">
          <Link to="/products">
            <ArrowLeft className="h-4 w-4" />
            Volver a productos
          </Link>
        </Button>

        <Card className="rounded-3xl border-destructive/30 shadow-sm">
          <CardContent className="p-6">
            <h1 className="font-semibold">No se pudo cargar el producto</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que exista y que el backend esté arrancado.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  const product = productQuery.data;
  const title = getProductTitle(product);
  const price = getProductPrice(product);

  const timeline = timelineQuery.data;
  const summary = timeline?.summary;

  const difference = summary?.difference ?? null;
  const differencePercent = summary?.differencePercent ?? null;
  const hasDifference = difference !== null && difference !== 0;

  return (
    <section className="space-y-6">
      <Button asChild variant="ghost" className="w-fit rounded-2xl">
        <Link to="/products">
          <ArrowLeft className="h-4 w-4" />
          Volver a productos
        </Link>
      </Button>

      <Card className="overflow-hidden rounded-3xl shadow-sm">
        <CardContent className="grid gap-6 p-5 md:grid-cols-[180px_1fr] md:p-6">
          <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-3xl bg-white/70 p-5 md:h-44 md:w-44 md:p-4">
            {product.thumbnailUrl ? (
              <img
                src={product.thumbnailUrl}
                alt={title}
                className="h-full w-full object-contain"
              />
            ) : (
              <ImageOff className="h-8 w-8 text-muted-foreground" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Producto</Badge>

              {product.isActive === false ? (
                <Badge variant="outline">Inactivo</Badge>
              ) : (
                <Badge variant="outline">Activo</Badge>
              )}

              {product.postalCode ? (
                <Badge variant="outline">{product.postalCode}</Badge>
              ) : null}
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-3">
              <div className="rounded-3xl bg-accent/70 px-5 py-4">
                <p className="text-sm text-accent-foreground/80">
                  Precio actual
                </p>
                <p className="mt-1 text-3xl font-semibold">
                  {formatMoney(price)}
                </p>
              </div>

              {product.unitPrice !== null && product.unitPrice !== undefined ? (
                <div className="rounded-3xl bg-muted/70 px-5 py-4">
                  <p className="text-sm text-muted-foreground">
                    Precio unitario
                  </p>
                  <p className="mt-1 text-2xl font-semibold">
                    {formatMoney(product.unitPrice)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.unitName ? `/ ${product.unitName}` : ""}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-muted/70 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Package className="h-4 w-4" />
                  ID externo
                </div>
                <p className="mt-1 font-medium">{product.externalId}</p>
              </div>

              <div className="rounded-2xl bg-muted/70 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarClock className="h-4 w-4" />
                  Actualizado
                </div>
                <p className="mt-1 font-medium">
                  {formatDate(product.updatedAt)}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/70 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {hasDifference && difference > 0 ? (
                    <TrendingUp className="h-4 w-4 text-destructive" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-success" />
                  )}
                  Evolución anual
                </div>

                {timelineQuery.isLoading ? (
                  <Skeleton className="mt-2 h-6 w-24 rounded-full" />
                ) : hasDifference ? (
                  <p
                    className={
                      difference > 0
                        ? "mt-1 font-semibold text-destructive"
                        : "mt-1 font-semibold text-success"
                    }
                  >
                    {difference > 0 ? "+" : ""}
                    {formatMoney(difference)}
                    {differencePercent !== null
                      ? ` · ${differencePercent > 0 ? "+" : ""}${differencePercent}%`
                      : ""}
                  </p>
                ) : (
                  <p className="mt-1 font-medium">Sin cambios</p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {timelineQuery.isLoading ? (
        <Skeleton className="h-72 rounded-3xl" />
      ) : null}

      {timelineQuery.isError ? (
        <Card className="rounded-3xl border-destructive/30 shadow-sm">
          <CardContent className="p-6">
            <h2 className="font-semibold">No se pudo cargar el histórico</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              El producto se ha cargado, pero falló el timeline de precios.
            </p>
          </CardContent>
        </Card>
      ) : null}

      {timelineQuery.isSuccess ? (
        <ProductPriceTimelineChart points={timelineQuery.data.points} />
      ) : null}
    </section>
  );
}
