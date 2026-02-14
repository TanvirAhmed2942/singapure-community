"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type PaginationData = {
  page: number;
  pageSize: number;
  totalCount: number;
};

const ROWS_PER_PAGE_OPTIONS = [10, 20, 50, 100] as const;

type PageLimitProps = {
  pagination: PaginationData;
  onPaginationChange: (pagination: PaginationData) => void;
  itemLabel?: string;
  className?: string;
  /** When true, only show centered pagination (prev, numbers, next) in image style. */
  compact?: boolean;
};

function getPageNumbers(currentPage: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 2) {
    return [1, 2, 3, "ellipsis", totalPages];
  }
  if (currentPage >= totalPages - 1) {
    return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages];
}

export default function PageLimit({
  pagination,
  onPaginationChange,
  itemLabel = "items",
  className,
  compact = false,
}: PageLimitProps) {
  const { page, pageSize, totalCount } = pagination;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  const handlePageSizeChange = (value: string) => {
    const newPageSize = Number(value);
    const newPage = Math.min(page, Math.ceil(totalCount / newPageSize) || 1);
    onPaginationChange({
      page: newPage,
      pageSize: newPageSize,
      totalCount,
    });
  };

  const goToPage = (newPage: number) => {
    const clamped = Math.max(1, Math.min(newPage, totalPages));
    onPaginationChange({ page: clamped, pageSize, totalCount });
  };

  const pageNumbers = getPageNumbers(page, totalPages);

  const paginationControls = (
    <div className="flex items-center justify-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        className="size-9 rounded-full border border-zinc-200 text-zinc-500 hover:bg-zinc-100 disabled:opacity-50"
        onClick={() => goToPage(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="size-4" />
      </Button>
      {pageNumbers.map((p, i) =>
        p === "ellipsis" ? (
          <span
            key={`ellipsis-${i}`}
            className="flex size-9 items-center justify-center text-zinc-500"
          >
            ...
          </span>
        ) : (
          <Button
            key={p}
            variant="ghost"
            size="icon"
            className={cn(
              "size-9 rounded-full text-sm font-medium",
              p === page
                ? "bg-linear-to-r from-[#FF9A8B] to-[#FFA07A] hover:from-[#FF7043] hover:to-[#E64A19] text-white hover:text-white"
                : "border border-zinc-200 text-zinc-700 hover:bg-zinc-100"
            )}
            onClick={() => goToPage(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </Button>
        )
      )}
      <Button
        variant="ghost"
        size="icon"
        className="size-9 rounded-full border border-zinc-200 text-zinc-500 hover:bg-zinc-100 disabled:opacity-50"
        onClick={() => goToPage(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="size-4" />
      </Button>
    </div>
  );

  if (compact) {
    return (
      <div
        className={cn(
          "flex items-center justify-center border-t border-zinc-100 bg-white px-4 py-3",
          className
        )}
      >
        {paginationControls}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 border border-zinc-200 bg-white px-4 py-3 rounded-lg",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm text-zinc-500">Rows per page</span>
        <Select value={String(pageSize)} onValueChange={handlePageSizeChange}>
          <SelectTrigger className="h-8 w-[70px] rounded-md border border-zinc-200 bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROWS_PER_PAGE_OPTIONS.map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="text-sm text-zinc-500">
        Showing{" "}
        <span className="font-medium text-zinc-900">{start}</span>
        {" to "}
        <span className="font-medium text-zinc-900">{end}</span>
        {" of "}
        <span className="font-medium text-zinc-900">{totalCount.toLocaleString()}</span>
        {" "}
        {itemLabel}
      </div>

      {paginationControls}
    </div>
  );
}
