import { useState } from "react";
import { AlertCircle, PackageSearch, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";

import { useProductsSearch } from "../api/products.queries";
import { ProductCard } from "../components/product-card";

const DEFAULT_POSTAL_CODE = "28001";
const PAGE_SIZE = 24;

function ProductsSkeleton() {
  return (
    <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 9 }).map((_, index) => (
        <Card key={index} className="h-full rounded-3xl">
          <CardContent className="space-y-4 p-4">
            <div className="flex gap-4">
              <Skeleton className="h-20 w-20 rounded-3xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </div>

            <Skeleton className="h-8 rounded-2xl" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ProductsError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="rounded-3xl border-destructive/30 shadow-sm">
      <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold">No se pudieron cargar productos</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que el backend esté arrancado y que exista catálogo
              sincronizado.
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

function EmptyProducts({ hasSearch }: { hasSearch: boolean }) {
  return (
    <Card className="rounded-3xl border-dashed shadow-sm">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
          <PackageSearch className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          {hasSearch ? "Sin resultados" : "No hay productos"}
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {hasSearch
            ? "Prueba con otro término de búsqueda."
            : "Sincroniza el catálogo desde el backend para ver productos aquí."}
        </p>
      </CardContent>
    </Card>
  );
}

export function ProductsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const productsQuery = useProductsSearch({
    search: debouncedSearch || undefined,
    postalCode: DEFAULT_POSTAL_CODE,
    page,
    limit: PAGE_SIZE,
  });

  const products = productsQuery.data?.data ?? [];
  const total = productsQuery.data?.total ?? 0;
  const totalPages = productsQuery.data?.totalPages ?? 1;

  const hasPreviousPage = page > 1;
  const hasNextPage = page < totalPages;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Catálogo
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Buscar productos
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Explora el catálogo sincronizado y consulta precios actuales.
          </p>
        </div>

        <div className="rounded-2xl border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
          <span className="font-medium text-foreground">{total}</span> productos
          encontrados
        </div>
      </div>

      <Card className="rounded-3xl shadow-sm">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Buscar leche, aceite, yogur, pollo..."
              className="h-12 rounded-2xl pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {productsQuery.isLoading ? <ProductsSkeleton /> : null}

      {productsQuery.isError ? (
        <ProductsError onRetry={() => void productsQuery.refetch()} />
      ) : null}

      {productsQuery.isSuccess && products.length === 0 ? (
        <EmptyProducts hasSearch={debouncedSearch.length > 0} />
      ) : null}

      {products.length > 0 ? (
        <>
          <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Página <span className="font-medium text-foreground">{page}</span>{" "}
              de{" "}
              <span className="font-medium text-foreground">{totalPages}</span>
            </p>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-2xl"
                disabled={!hasPreviousPage || productsQuery.isFetching}
                onClick={() => setPage((currentPage) => currentPage - 1)}
              >
                Anterior
              </Button>

              <Button
                type="button"
                variant="outline"
                className="rounded-2xl"
                disabled={!hasNextPage || productsQuery.isFetching}
                onClick={() => setPage((currentPage) => currentPage + 1)}
              >
                Siguiente
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
