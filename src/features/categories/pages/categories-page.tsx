import { useMemo, useState } from "react";
import { AlertCircle, FolderTree, PackageSearch } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/features/products/components/product-card";

import {
  useCategoriesTree,
  useCategoryProducts,
} from "../api/categories.queries";
import { CategoryTree } from "../components/category-tree";
import type { CategoryTreeItem } from "../types/category.types";

const DEFAULT_POSTAL_CODE = "28001";
const PAGE_SIZE = 24;

function flattenCategories(categories: CategoryTreeItem[]): CategoryTreeItem[] {
  return categories.flatMap((category) => [
    category,
    ...flattenCategories(category.children),
  ]);
}

function CategoriesSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Card className="rounded-3xl">
        <CardContent className="space-y-3 p-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton key={index} className="h-10 rounded-2xl" />
          ))}
        </CardContent>
      </Card>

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
    </div>
  );
}

function CategoriesError({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="rounded-3xl border-destructive/30 shadow-sm">
      <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold">No se pudieron cargar categorías</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Revisa que el backend esté arrancado y que el catálogo esté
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

function EmptyCategoryProducts() {
  return (
    <Card className="rounded-3xl border-dashed shadow-sm">
      <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-secondary text-secondary-foreground">
          <PackageSearch className="h-7 w-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">
          Sin productos en esta categoría
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Prueba con otra categoría o revisa que el sync haya terminado bien.
        </p>
      </CardContent>
    </Card>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid auto-rows-fr gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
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

export function CategoriesPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );
  const [page, setPage] = useState(1);

  const categoriesQuery = useCategoriesTree({
    postalCode: DEFAULT_POSTAL_CODE,
    activeOnly: true,
  });

  const allCategories = useMemo(
    () => flattenCategories(categoriesQuery.data ?? []),
    [categoriesQuery.data],
  );

  const selectedCategory =
    allCategories.find((category) => category.id === selectedCategoryId) ??
    allCategories[0] ??
    null;

  const selectedCategoryEffectiveId = selectedCategory?.id ?? null;

  const productsQuery = useCategoryProducts(selectedCategoryEffectiveId, {
    postalCode: DEFAULT_POSTAL_CODE,
    page,
    limit: PAGE_SIZE,
  });

  const products = productsQuery.data?.data ?? [];
  const total = productsQuery.data?.total ?? 0;
  const totalPages = productsQuery.data?.totalPages ?? 1;

  const hasPreviousPage = page > 1;
  const hasNextPage = page < totalPages;

  function handleSelectCategory(category: CategoryTreeItem) {
    setSelectedCategoryId(category.id);
    setPage(1);
  }

  if (categoriesQuery.isLoading) {
    return (
      <section className="space-y-6">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Explorar
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Categorías
          </h1>
        </div>

        <CategoriesSkeleton />
      </section>
    );
  }

  if (categoriesQuery.isError) {
    return (
      <section className="space-y-6">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Explorar
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Categorías
          </h1>
        </div>

        <CategoriesError onRetry={() => void categoriesQuery.refetch()} />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Explorar
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Categorías
          </h1>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Navega por el catálogo usando el árbol de categorías sincronizado.
          </p>
        </div>

        <div className="rounded-2xl border bg-card px-4 py-3 text-sm text-muted-foreground shadow-sm">
          <span className="font-medium text-foreground">{total}</span> productos
          en categoría
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit rounded-3xl shadow-sm lg:sticky lg:top-5">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                <FolderTree className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-semibold">Árbol de categorías</h2>
                <p className="text-sm text-muted-foreground">
                  {allCategories.length} categorías
                </p>
              </div>
            </div>

            <div className="max-h-[45dvh] overflow-y-auto pr-1 lg:max-h-[65dvh]">
              <CategoryTree
                categories={categoriesQuery.data ?? []}
                selectedCategoryId={selectedCategoryEffectiveId}
                onSelectCategory={handleSelectCategory}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="rounded-3xl shadow-sm">
            <CardContent className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Categoría seleccionada
                </p>
                <h2 className="text-xl font-semibold tracking-tight">
                  {selectedCategory?.name ?? "Sin categoría"}
                </h2>
              </div>

              {selectedCategory ? (
                <p className="text-sm text-muted-foreground">
                  Nivel {selectedCategory.level}
                </p>
              ) : null}
            </CardContent>
          </Card>

          {productsQuery.isLoading ? <ProductsSkeleton /> : null}

          {productsQuery.isError ? (
            <CategoriesError onRetry={() => void productsQuery.refetch()} />
          ) : null}

          {productsQuery.isSuccess && products.length === 0 ? (
            <EmptyCategoryProducts />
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
                  Página{" "}
                  <span className="font-medium text-foreground">{page}</span> de{" "}
                  <span className="font-medium text-foreground">
                    {totalPages}
                  </span>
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
        </div>
      </div>
    </section>
  );
}
