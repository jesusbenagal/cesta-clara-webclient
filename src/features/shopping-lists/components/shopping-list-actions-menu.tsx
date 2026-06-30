import { useState, type FormEvent } from "react";
import {
  Archive,
  CheckCheck,
  Copy,
  MoreHorizontal,
  Pencil,
  RefreshCcw,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  useArchiveShoppingList,
  useClearCheckedShoppingListItems,
  useDeleteShoppingList,
  useDuplicateShoppingList,
  useRefreshShoppingListPrices,
  useRestoreShoppingList,
  useUpdateShoppingList,
} from "../api/shopping-lists.queries";
import type { ShoppingListDetail } from "../types/shopping-list.types";

type ShoppingListActionsMenuProps = {
  shoppingList: ShoppingListDetail;
};

export function ShoppingListActionsMenu({
  shoppingList,
}: ShoppingListActionsMenuProps) {
  const navigate = useNavigate();

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [nameValue, setNameValue] = useState(shoppingList.name);
  const [descriptionValue, setDescriptionValue] = useState(
    shoppingList.description ?? "",
  );

  const updateMutation = useUpdateShoppingList(shoppingList.id);
  const duplicateMutation = useDuplicateShoppingList(shoppingList.id);
  const archiveMutation = useArchiveShoppingList(shoppingList.id);
  const restoreMutation = useRestoreShoppingList(shoppingList.id);
  const deleteMutation = useDeleteShoppingList(shoppingList.id);
  const refreshPricesMutation = useRefreshShoppingListPrices(shoppingList.id);
  const clearCheckedItemsMutation = useClearCheckedShoppingListItems(
    shoppingList.id,
  );

  const isArchived = shoppingList.status === "archived";

  const isPending =
    updateMutation.isPending ||
    duplicateMutation.isPending ||
    archiveMutation.isPending ||
    restoreMutation.isPending ||
    deleteMutation.isPending ||
    refreshPricesMutation.isPending ||
    clearCheckedItemsMutation.isPending;

  const canSubmitEdit =
    nameValue.trim().length > 0 && !updateMutation.isPending;

  function resetEditForm() {
    setNameValue(shoppingList.name);
    setDescriptionValue(shoppingList.description ?? "");
  }

  function handleEditOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      resetEditForm();
    }

    setEditDialogOpen(nextOpen);
  }

  async function handleEditSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmitEdit) {
      return;
    }

    try {
      await updateMutation.mutateAsync({
        name: nameValue.trim(),
        description: descriptionValue.trim() || undefined,
      });

      toast.success("Lista actualizada");
      setEditDialogOpen(false);
    } catch {
      toast.error("No se pudo actualizar la lista");
    }
  }

  async function handleRefreshPrices() {
    try {
      const result = await refreshPricesMutation.mutateAsync();

      if (result.changedItems.length > 0) {
        toast.success(
          `Precios actualizados: ${result.changedItems.length} cambios`,
        );
      } else {
        toast.success("Precios actualizados sin cambios");
      }
    } catch {
      toast.error("No se pudieron refrescar los precios");
    }
  }

  async function handleClearCheckedItems() {
    try {
      const result = await clearCheckedItemsMutation.mutateAsync();

      if (result.deletedCount === 0) {
        toast.info("No hay productos comprados para limpiar");
      } else {
        toast.success(`${result.deletedCount} productos eliminados`);
      }
    } catch {
      toast.error("No se pudieron limpiar los productos comprados");
    }
  }

  async function handleDuplicate() {
    try {
      const duplicatedList = await duplicateMutation.mutateAsync({
        resetChecked: true,
      });

      toast.success("Lista duplicada");

      if (duplicatedList.id) {
        navigate(`/shopping-lists/${duplicatedList.id}`);
      }
    } catch {
      toast.error("No se pudo duplicar la lista");
    }
  }

  async function handleArchive() {
    try {
      await archiveMutation.mutateAsync();
      toast.success("Lista archivada");
    } catch {
      toast.error("No se pudo archivar la lista");
    }
  }

  async function handleRestore() {
    try {
      await restoreMutation.mutateAsync();
      toast.success("Lista restaurada");
    } catch {
      toast.error("No se pudo restaurar la lista");
    }
  }

  async function handleDelete() {
    try {
      await deleteMutation.mutateAsync();

      toast.success("Lista eliminada");
      setDeleteDialogOpen(false);
      navigate("/shopping-lists");
    } catch {
      toast.error("No se pudo eliminar la lista");
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-2xl"
            disabled={isPending}
            aria-label="Acciones de lista"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56 rounded-2xl">
          <DropdownMenuItem
            disabled={isPending}
            onClick={() => handleEditOpenChange(true)}
          >
            <Pencil className="h-4 w-4" />
            Editar lista
          </DropdownMenuItem>

          <DropdownMenuItem disabled={isPending} onClick={handleRefreshPrices}>
            <RefreshCcw className="h-4 w-4" />
            Refrescar precios
          </DropdownMenuItem>

          <DropdownMenuItem
            disabled={isPending}
            onClick={handleClearCheckedItems}
          >
            <CheckCheck className="h-4 w-4" />
            Limpiar comprados
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem disabled={isPending} onClick={handleDuplicate}>
            <Copy className="h-4 w-4" />
            Duplicar lista
          </DropdownMenuItem>

          {isArchived ? (
            <DropdownMenuItem disabled={isPending} onClick={handleRestore}>
              <RotateCcw className="h-4 w-4" />
              Restaurar lista
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem disabled={isPending} onClick={handleArchive}>
              <Archive className="h-4 w-4" />
              Archivar lista
            </DropdownMenuItem>
          )}

          <DropdownMenuSeparator />

          <DropdownMenuItem
            disabled={isPending}
            className="text-destructive focus:text-destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            Eliminar lista
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={editDialogOpen} onOpenChange={handleEditOpenChange}>
        <DialogContent className="rounded-3xl sm:max-w-md">
          <form onSubmit={handleEditSubmit}>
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
                onClick={() => setEditDialogOpen(false)}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                className="rounded-2xl"
                disabled={!canSubmitEdit}
              >
                {updateMutation.isPending ? "Guardando..." : "Guardar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="rounded-3xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Eliminar lista</DialogTitle>
            <DialogDescription>
              Esta acción eliminará la lista y todos sus productos. No se puede
              deshacer.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              className="rounded-2xl"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancelar
            </Button>

            <Button
              type="button"
              variant="destructive"
              className="rounded-2xl"
              disabled={deleteMutation.isPending}
              onClick={handleDelete}
            >
              {deleteMutation.isPending ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
