import { useState } from "react";
import { ImageOff, Loader2, Plus, Search, ShoppingBasket } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useProductsSearch } from "@/features/products/api/products.queries";
import type { ProductListItem } from "@/features/products/types/product.types";
import { formatMoney } from "@/shared/lib/format-money";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";

import { useAddShoppingListItem } from "../api/shopping-lists.queries";

type AddProductToShoppingListDialogProps = {
  shoppingListId: string;
  postalCode?: string | null;
};

function getProductTitle(product: ProductListItem) {
  return product.displayName || product.name;
}

function getProductPrice(product: ProductListItem) {
  return product.price ?? product.priceCents / 100;
}

function ProductResultSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-2xl border p-3"
        >
          <Skeleton className="h-14 w-14 rounded-2xl" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-24" />
          </div>

          <Skeleton className="h-9 w-20 rounded-2xl" />
        </div>
      ))}
    </div>
  );
}

type ProductResultRowProps = {
  product: ProductListItem;
  disabled?: boolean;
  isAdding?: boolean;
  onAdd: (product: ProductListItem) => void;
};

function ProductResultRow({
  product,
  disabled,
  isAdding,
  onAdd,
}: ProductResultRowProps) {
  const title = getProductTitle(product);
  const price = getProductPrice(product);

  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-3">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-muted">
        {product.thumbnailUrl ? (
          <img
            src={product.thumbnailUrl}
            alt={title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <ImageOff className="h-5 w-5 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-sm font-semibold tracking-tight">
          {title}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <Badge variant="outline">{formatMoney(price)}</Badge>

          {product.unitPrice !== null && product.unitPrice !== undefined ? (
            <span className="text-xs text-muted-foreground">
              {formatMoney(product.unitPrice)}
              {product.unitName ? ` / ${product.unitName}` : ""}
            </span>
          ) : null}
        </div>
      </div>

      <Button
        type="button"
        size="sm"
        className="shrink-0 rounded-2xl"
        disabled={disabled}
        onClick={() => onAdd(product)}
      >
        {isAdding ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        Añadir
      </Button>
    </div>
  );
}

export function AddProductToShoppingListDialog({
  shoppingListId,
  postalCode,
}: AddProductToShoppingListDialogProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [addingProductId, setAddingProductId] = useState<string | null>(null);

  const debouncedSearch = useDebouncedValue(search.trim(), 350);
  const shouldSearch = open && debouncedSearch.length >= 2;

  const productsQuery = useProductsSearch(
    {
      search: debouncedSearch,
      postalCode: postalCode || "28001",
      page: 1,
      limit: 20,
    },
    {
      enabled: shouldSearch,
    },
  );

  const addItemMutation = useAddShoppingListItem(shoppingListId);

  async function handleAddProduct(product: ProductListItem) {
    try {
      setAddingProductId(product.id);

      await addItemMutation.mutateAsync({
        productId: product.id,
        quantity: 1,
      });

      toast.success("Producto añadido a la lista");
    } catch {
      toast.error("No se pudo añadir el producto");
    } finally {
      setAddingProductId(null);
    }
  }

  const products = productsQuery.data?.data ?? [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" className="rounded-2xl">
          <Plus className="h-4 w-4" />
          Añadir producto
        </Button>
      </DialogTrigger>

      <DialogContent className="flex max-h-[85dvh] flex-col overflow-hidden rounded-3xl p-0 sm:max-w-2xl">
        <div className="shrink-0 border-b px-5 pb-4 pt-5 sm:px-6">
          <DialogHeader>
            <DialogTitle>Añadir producto</DialogTitle>
            <DialogDescription>
              Busca productos del catálogo y añádelos a esta lista. Si ya
              existe, se sumará una unidad.
            </DialogDescription>
          </DialogHeader>

          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar leche, aceite, yogur..."
              className="h-11 rounded-2xl pl-9"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {debouncedSearch.length < 2 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-6 py-14 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
                <ShoppingBasket className="h-7 w-7" />
              </div>

              <h3 className="text-lg font-semibold tracking-tight">
                Busca un producto
              </h3>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Escribe al menos 2 letras para consultar el catálogo.
              </p>
            </div>
          ) : null}

          {productsQuery.isLoading ? <ProductResultSkeleton /> : null}

          {productsQuery.isError ? (
            <div className="rounded-2xl border border-destructive/30 bg-card p-4">
              <p className="font-medium">No se pudieron buscar productos</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Revisa que el backend esté arrancado.
              </p>
            </div>
          ) : null}

          {productsQuery.isSuccess && products.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-card p-6 text-center">
              <p className="font-medium">Sin resultados</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Prueba con otro término de búsqueda.
              </p>
            </div>
          ) : null}

          {products.length > 0 ? (
            <div className="space-y-3 pb-2">
              {products.map((product) => (
                <ProductResultRow
                  key={product.id}
                  product={product}
                  disabled={addItemMutation.isPending}
                  isAdding={addingProductId === product.id}
                  onAdd={handleAddProduct}
                />
              ))}
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
