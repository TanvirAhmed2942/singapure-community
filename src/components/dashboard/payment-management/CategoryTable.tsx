"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, Pencil, UtensilsCrossed } from "lucide-react";
import PageLimit, { type PaginationData } from "@/components/common/pagelimit/PageLimit";
import AddEditCategoryModal from "./AddEditCategoryModal";

export type CategoryStatus = "active" | "hidden";

export type Category = {
  id: string;
  name: string;
  icon?: React.ReactNode;
  status: CategoryStatus;
  posts: number;
};

type CategoryTableProps = {
  categories?: Category[];
  className?: string;
};

const PAGE_SIZE = 9;

function StatusPill({ status }: { status: CategoryStatus }) {
  const isActive = status === "active";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        isActive ? "bg-green-100 text-green-500" : "bg-zinc-200 text-zinc-600"
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          isActive ? "bg-green-500" : "bg-zinc-500"
        )}
        aria-hidden
      />
      {isActive ? "Active" : "Hidden"}
    </span>
  );
}

function CategoryIcon({ icon }: { icon?: React.ReactNode }) {
  return (
    <div className="flex size-10 items-center justify-center rounded-full bg-[#e8f6fe] text-[#5BC0C0]">
      {icon ?? <UtensilsCrossed className="size-5" />}
    </div>
  );
}

const defaultCategories: Category[] = [
  { id: "1", name: "Entertainment", status: "active", posts: 1248 },
  { id: "2", name: "Entertainment", status: "hidden", posts: 1248 },
  { id: "3", name: "Entertainment", status: "active", posts: 1248 },
  { id: "4", name: "Entertainment", status: "hidden", posts: 1248 },
  { id: "5", name: "Entertainment", status: "active", posts: 1248 },
  { id: "6", name: "Entertainment", status: "hidden", posts: 1248 },
  { id: "7", name: "Entertainment", status: "active", posts: 1248 },
  { id: "8", name: "Entertainment", status: "hidden", posts: 1248 },
  { id: "9", name: "Entertainment", status: "active", posts: 1248 },
  { id: "10", name: "Entertainment", status: "hidden", posts: 1248 },
  { id: "11", name: "Entertainment", status: "active", posts: 1248 },
  { id: "12", name: "Entertainment", status: "hidden", posts: 1248 },
];

export default function CategoryTable({
  categories = defaultCategories,
  className,
}: CategoryTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalMode, setModalMode] = React.useState<"add" | "edit">("add");
  const [selectedCategory, setSelectedCategory] = React.useState<Category | null>(null);
  const [localCategories, setLocalCategories] = React.useState(categories);
  React.useEffect(() => {
    setLocalCategories(categories);
  }, [categories]);

  const handleOpenAdd = () => {
    setModalMode("add");
    setSelectedCategory(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (category: Category) => {
    setModalMode("edit");
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const handleModalSave = (data: { name: string; status: CategoryStatus }) => {
    if (modalMode === "add") {
      setLocalCategories((prev) => [
        ...prev,
        {
          id: String(prev.length + 1),
          name: data.name,
          status: data.status,
          posts: 0,
        },
      ]);
    } else if (selectedCategory) {
      setLocalCategories((prev) =>
        prev.map((c) =>
          c.id === selectedCategory.id
            ? { ...c, name: data.name, status: data.status }
            : c
        )
      );
    }
    setModalOpen(false);
  };

  const filtered = React.useMemo(() => {
    return localCategories.filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [localCategories, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageData = filtered.slice(start, start + PAGE_SIZE);

  const pagination: PaginationData = React.useMemo(
    () => ({ page: currentPage, pageSize: PAGE_SIZE, totalCount: filtered.length }),
    [currentPage, filtered.length]
  );

  const handlePaginationChange = React.useCallback((p: PaginationData) => {
    setPage(p.page);
  }, []);

  return (
    <Card
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 bg-white px-4 py-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            className="h-10 w-full rounded-lg border-[1.5px] border-orange-200 bg-white pl-9 pr-4 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-orange-200"
            placeholder="Search categories or tags..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Button
          type="button"
          className="h-10 rounded-lg bg-linear-to-r from-[#FF9A8B] to-[#FFA07A] hover:from-[#FF7043] hover:to-[#E64A19] px-4 text-white shadow-sm hover:opacity-90"
          aria-label="Create new category"
          onClick={handleOpenAdd}
        >
          <Plus className="mr-2 size-4" />
          Create New Category
        </Button>
      </div>

      <AddEditCategoryModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        mode={modalMode}
        category={selectedCategory}
        onSave={handleModalSave}
      />

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-0 bg-[#e8f6fe]  first:rounded-t-lg">
              <TableHead className="rounded-tl-lg px-4 py-3 text-sm font-semibold text-zinc-900">
                Category Name
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Icon
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Status
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Posts
              </TableHead>
              <TableHead className="rounded-tr-lg px-4 py-3 text-center text-sm font-semibold text-zinc-900">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageData.map((category) => (
              <TableRow
                key={category.id}
                className="border-b border-zinc-100 bg-white hover:bg-zinc-50/50"
              >
                <TableCell className="px-4 py-3 text-sm font-medium text-zinc-900">
                  {category.name}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <CategoryIcon icon={category.icon} />
                </TableCell>
                <TableCell className="px-4 py-3">

                  <StatusPill status={category.status} />

                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-zinc-900">
                  {category.posts.toLocaleString()}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <div className="flex items-center justify-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9 rounded-full bg-green-100 text-green-500 hover:bg-green-200 hover:text-green-500"
                      aria-label="Edit category"
                      onClick={() => handleOpenEdit(category)}
                    >
                      <Pencil className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <PageLimit
          compact
          pagination={pagination}
          onPaginationChange={handlePaginationChange}
        />
      </CardContent>
    </Card>
  );
}
