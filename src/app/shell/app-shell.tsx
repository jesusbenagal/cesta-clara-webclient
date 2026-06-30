import {
  BarChart3,
  ListChecks,
  Search,
  ShoppingBasket,
  Tags,
} from "lucide-react";
import { NavLink, Outlet } from "react-router";

import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Listas",
    path: "/shopping-lists",
    icon: ListChecks,
  },
  {
    label: "Buscar",
    path: "/products",
    icon: Search,
  },
  {
    label: "Categorías",
    path: "/categories",
    icon: Tags,
  },
  {
    label: "Precios",
    path: "/price-tracking",
    icon: BarChart3,
  },
];

export function AppShell() {
  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r bg-card/80 p-5 backdrop-blur lg:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <ShoppingBasket className="h-5 w-5" />
          </div>

          <div>
            <p className="text-lg font-semibold tracking-tight">Cesta Clara</p>
            <p className="text-sm text-muted-foreground">Compra y precios</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition",
                  "hover:bg-secondary hover:text-secondary-foreground",
                  isActive &&
                    "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="pb-24 lg:ml-72 lg:pb-0">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-50 h-20 border-t bg-card px-2 py-2 backdrop-blur lg:hidden">
        <div className="grid h-full grid-cols-4 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs font-medium text-muted-foreground transition",
                  isActive && "bg-secondary text-secondary-foreground",
                )
              }
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
