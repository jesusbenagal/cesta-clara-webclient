import { useState } from "react";
import { ChevronRight, FolderTree } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { CategoryTreeItem } from "../types/category.types";

type CategoryTreeProps = {
  categories: CategoryTreeItem[];
  selectedCategoryId: string | null;
  onSelectCategory: (category: CategoryTreeItem) => void;
};

type CategoryTreeNodeProps = {
  category: CategoryTreeItem;
  selectedCategoryId: string | null;
  expandedIds: Set<string>;
  onToggleExpanded: (categoryId: string) => void;
  onSelectCategory: (category: CategoryTreeItem) => void;
};

function CategoryTreeNode({
  category,
  selectedCategoryId,
  expandedIds,
  onToggleExpanded,
  onSelectCategory,
}: CategoryTreeNodeProps) {
  const isSelected = category.id === selectedCategoryId;
  const hasChildren = category.children.length > 0;
  const isExpanded = expandedIds.has(category.id);

  function handleClick() {
    onSelectCategory(category);

    if (hasChildren) {
      onToggleExpanded(category.id);
    }
  }

  return (
    <div>
      <Button
        type="button"
        variant="ghost"
        aria-expanded={hasChildren ? isExpanded : undefined}
        className={cn(
          "h-auto w-full justify-start rounded-2xl px-3 py-2 text-left",
          isSelected &&
            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
        )}
        onClick={handleClick}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {hasChildren ? (
            <ChevronRight
              className={cn(
                "h-4 w-4 shrink-0 transition-transform",
                isExpanded && "rotate-90",
              )}
            />
          ) : (
            <span className="h-4 w-4 shrink-0" />
          )}

          <span className="truncate">{category.name}</span>
        </span>
      </Button>

      {hasChildren && isExpanded ? (
        <div className="ml-4 mt-1 space-y-1 border-l pl-2">
          {category.children.map((child) => (
            <CategoryTreeNode
              key={child.id}
              category={child}
              selectedCategoryId={selectedCategoryId}
              expandedIds={expandedIds}
              onToggleExpanded={onToggleExpanded}
              onSelectCategory={onSelectCategory}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function CategoryTree({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryTreeProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  function handleToggleExpanded(categoryId: string) {
    setExpandedIds((currentExpandedIds) => {
      const nextExpandedIds = new Set(currentExpandedIds);

      if (nextExpandedIds.has(categoryId)) {
        nextExpandedIds.delete(categoryId);
      } else {
        nextExpandedIds.add(categoryId);
      }

      return nextExpandedIds;
    });
  }

  if (categories.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed bg-card p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <FolderTree className="h-6 w-6" />
        </div>

        <p className="font-medium">No hay categorías</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Sincroniza el catálogo para ver el árbol.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {categories.map((category) => (
        <CategoryTreeNode
          key={category.id}
          category={category}
          selectedCategoryId={selectedCategoryId}
          expandedIds={expandedIds}
          onToggleExpanded={handleToggleExpanded}
          onSelectCategory={onSelectCategory}
        />
      ))}
    </div>
  );
}
