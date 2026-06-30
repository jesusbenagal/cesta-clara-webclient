import { Navigate, Route, Routes } from "react-router";

import { ShoppingListDetailPage } from "@/features/shopping-lists/pages/shopping-list-detail-page";
import { ShoppingListsPage } from "@/features/shopping-lists/pages/shopping-lists-page";
import { ProductsPage } from "@/features/products/pages/products-page";
import { ProductDetailPage } from "@/features/products/pages/product-detail-page";
import { CategoriesPage } from "@/features/categories/pages/categories-page";
import { PriceTrackingPage } from "@/features/price-tracking/pages/price-tracking-page";

import { AppShell } from "../shell/app-shell";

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

        <Route path="/categories" element={<CategoriesPage />} />

        <Route path="/price-tracking" element={<PriceTrackingPage />} />
      </Route>
    </Routes>
  );
}
