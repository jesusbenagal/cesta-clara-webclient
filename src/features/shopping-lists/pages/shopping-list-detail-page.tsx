import { useParams } from "react-router";

import { Card, CardContent } from "@/components/ui/card";

export function ShoppingListDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="space-y-6">
      <div>
        <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
          Lista
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Detalle de lista
        </h1>

        <p className="mt-2 max-w-2xl text-muted-foreground">
          En la siguiente fase montamos los items, checks, totales y buscador
          para añadir productos.
        </p>
      </div>

      <Card className="rounded-3xl shadow-sm">
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">ID de lista: {id}</p>
        </CardContent>
      </Card>
    </section>
  );
}
