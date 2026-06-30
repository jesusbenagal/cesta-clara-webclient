import { useState, type FormEvent } from "react";
import { Pencil } from "lucide-react";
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

import { useUpdateShoppingList } from "../api/shopping-lists.queries";

type EditShoppingListDialogProps = {
  shoppingListId: string;
  name: string;
  description: string | null;
};

export function EditShoppingListDialog({
  shoppingListId,
  name,
  description,
}: EditShoppingListDialogProps) {
  const [open, setOpen] = useState(false);
  const [nameValue, setNameValue] = useState(name);
  const [descriptionValue, setDescriptionValue] = useState(description ?? "");

  const updateShoppingListMutation = useUpdateShoppingList(shoppingListId);

  const canSubmit =
    nameValue.trim().length > 0 && !updateShoppingListMutation.isPending;

  function resetForm() {
    setNameValue(name);
    setDescriptionValue(description ?? "");
  }

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      resetForm();
    }

    setOpen(nextOpen);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    try {
      await updateShoppingListMutation.mutateAsync({
        name: nameValue.trim(),
        description: descriptionValue.trim() || undefined,
      });

      toast.success("Lista actualizada");
      setOpen(false);
    } catch {
      toast.error("No se pudo actualizar la lista");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" className="rounded-2xl">
          <Pencil className="h-4 w-4" />
          Editar
        </Button>
      </DialogTrigger>

      <DialogContent className="rounded-3xl sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Editar lista</DialogTitle>
            <DialogDescription>
              Cambia el nombre o la descripción de esta lista.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-shopping-list-name">Nombre</Label>
              <Input
                id="edit-shopping-list-name"
                value={nameValue}
                onChange={(event) => setNameValue(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-shopping-list-description">
                Descripción
              </Label>
              <Textarea
                id="edit-shopping-list-description"
                value={descriptionValue}
                onChange={(event) => setDescriptionValue(event.target.value)}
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
              {updateShoppingListMutation.isPending
                ? "Guardando..."
                : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
