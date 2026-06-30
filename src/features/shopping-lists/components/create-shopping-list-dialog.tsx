import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useCreateShoppingList } from "../api/shopping-lists.queries";

export function CreateShoppingListDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [postalCode, setPostalCode] = useState("28001");

  const createShoppingListMutation = useCreateShoppingList();

  const canSubmit =
    name.trim().length > 0 && !createShoppingListMutation.isPending;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    try {
      await createShoppingListMutation.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
        postalCode: postalCode.trim() || undefined,
      });

      toast.success("Lista creada");

      setName("");
      setDescription("");
      setPostalCode("28001");
      setOpen(false);
    } catch {
      toast.error("No se pudo crear la lista");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-2xl">
          <Plus className="h-4 w-4" />
          Crear lista
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-3xl sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nueva lista</DialogTitle>
            <DialogDescription>
              Crea una lista para tu próxima compra.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shopping-list-name">Nombre</Label>
              <Input
                id="shopping-list-name"
                placeholder="Compra semanal"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="shopping-list-description">Descripción</Label>
              <Textarea
                id="shopping-list-description"
                placeholder="Opcional"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="shopping-list-postal-code">Código postal</Label>
              <Input
                id="shopping-list-postal-code"
                inputMode="numeric"
                value={postalCode}
                onChange={(event) => setPostalCode(event.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              className="rounded-2xl"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>

            <Button type="submit" className="rounded-2xl" disabled={!canSubmit}>
              {createShoppingListMutation.isPending
                ? "Creando..."
                : "Crear lista"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
