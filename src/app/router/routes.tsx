import { Navigate, Route, Routes } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingListDetailPage } from "@/features/shopping-lists/pages/shopping-list-detail-page";
import { ShoppingListsPage } from "@/features/shopping-lists/pages/shopping-lists-page";
import { ProductsPage } from "@/features/products/pages/products-page";
import { ProductDetailPage } from "@/features/products/pages/product-detail-page";

import { AppShell } from "../shell/app-shell";

type PlaceholderPageProps = {
  title: string;
  description: string;
  badge: string;
};

function PlaceholderPage({ title, description, badge }: PlaceholderPageProps) {
  return (
    <section className="space-y-6">
      <div>
        <Badge variant="secondary">{badge}</Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
      </div>

      <Card className="rounded-3xl shadow-sm">
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Pantalla preparada. En una fase posterior conectamos datos reales
            del backend.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/shopping-lists" replace />} />

        <Route path="/shopping-lists" element={<ShoppingListsPage />} />

        <Route
          path="/shopping-lists/:id"
          element={<ShoppingListDetailPage />}
        />

        <Route path="/products" element={<ProductsPage />} />

        <Route path="/products/:id" element={<ProductDetailPage />} />

        <Route
          path="/categories"
          element={
            <PlaceholderPage
              badge="Explorar"
              title="Categorías"
              description="Navega por el árbol de categorías del catálogo."
            />
          }
        />

        <Route
          path="/price-tracking"
          element={
            <PlaceholderPage
              badge="Precios"
              title="Seguimiento de precios"
              description="Consulta subidas, bajadas y evolución histórica."
            />
          }
        />
      </Route>
    </Routes>
  );
}
