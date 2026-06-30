import { useState } from "react";
import { Archive, Copy, MoreHorizontal, RotateCcw, Trash2 } from "lucide-react";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  useArchiveShoppingList,
  useDeleteShoppingList,
  useDuplicateShoppingList,
  useRestoreShoppingList,
} from "../api/shopping-lists.queries";
import type { ShoppingListDetail } from "../types/shopping-list.types";

type ShoppingListActionsMenuProps = {
  shoppingList: ShoppingListDetail;
};

export function ShoppingListActionsMenu({
  shoppingList,
}: ShoppingListActionsMenuProps) {
  const navigate = useNavigate();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const duplicateMutation = useDuplicateShoppingList(shoppingList.id);
  const archiveMutation = useArchiveShoppingList(shoppingList.id);
  const restoreMutation = useRestoreShoppingList(shoppingList.id);
  const deleteMutation = useDeleteShoppingList(shoppingList.id);

  const isArchived = shoppingList.status === "archived";

  const isPending =
    duplicateMutation.isPending ||
    archiveMutation.isPending ||
    restoreMutation.isPending ||
    deleteMutation.isPending;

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
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="rounded-2xl">
          <DropdownMenuItem onClick={handleDuplicate}>
            <Copy className="h-4 w-4" />
            Duplicar lista
          </DropdownMenuItem>

          {isArchived ? (
            <DropdownMenuItem onClick={handleRestore}>
              <RotateCcw className="h-4 w-4" />
              Restaurar lista
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem onClick={handleArchive}>
              <Archive className="h-4 w-4" />
              Archivar lista
            </DropdownMenuItem>
          )}

          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={() => setDeleteDialogOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            Eliminar lista
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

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
