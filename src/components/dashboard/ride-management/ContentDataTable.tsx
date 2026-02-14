"use client";

import React from "react";
import Image from "next/image";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, ThumbsUp, MessageCircle, Eye } from "lucide-react";
import PageLimit, { type PaginationData } from "@/components/common/pagelimit/PageLimit";

export type PostStatus = "active" | "hidden";

export type Post = {
  id: string;
  title: string;
  image?: string | null;
  authorName: string;
  authorAvatar?: string | null;
  timeAgo: string;
  category: string;
  status: PostStatus;
  likes: number;
  comments: number;
};

type ContentDataTableProps = {
  posts?: Post[];
  className?: string;
};

const STATUS_OPTIONS = [
  { value: "all", label: "Status" },
  { value: "active", label: "Active" },
  { value: "hidden", label: "Hidden" },
];

const PAGE_SIZE = 9;

function StatusPill({ status }: { status: PostStatus }) {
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

function formatEngagement(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
  return String(value);
}

const defaultPosts: Post[] = [
  { id: "1", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "2", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "3", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "4", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "5", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "6", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "7", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "8", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "9", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "10", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "11", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
  { id: "12", title: "Top 10 Hidden Gems in Seattle for 2024", authorName: "Sarah Jenkins", timeAgo: "2h ago", category: "Travel", status: "active", likes: 1200, comments: 84 },
];

export default function ContentDataTable({
  posts = defaultPosts,
  className,
}: ContentDataTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    let list = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (statusFilter !== "all") {
      list = list.filter((p) => p.status === statusFilter);
    }
    return list;
  }, [posts, searchQuery, statusFilter]);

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
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-100 bg-white px-4 py-4">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            className="h-10 w-full rounded-lg border-[1.5px] border-zinc-200 bg-white pl-9 pr-4 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-orange-200"
            placeholder="Search here..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-10 w-[130px] rounded-lg border-[1.5px] border-zinc-200 bg-white text-zinc-900">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-0 bg-[#E8F4FA] hover:bg-[#E8F4FA]">
              <TableHead className="rounded-tl-lg px-4 py-3 text-sm font-semibold text-zinc-900">
                Post Details
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Category
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Status
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Engagement
              </TableHead>
              <TableHead className="rounded-tr-lg px-4 py-3 text-center text-sm font-semibold text-zinc-900">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageData.map((post) => (
              <TableRow
                key={post.id}
                className="border-b border-zinc-100 bg-white hover:bg-zinc-50/50"
              >
                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#E8F4FA]">
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt=""
                          width={48}
                          height={48}
                          className="size-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="size-10 rounded-lg bg-zinc-300/60" />
                      )}
                    </div>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-sm font-medium text-zinc-900">
                        {post.title}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                        <Avatar className="size-5">
                          <AvatarImage src={post.authorAvatar ?? undefined} alt={post.authorName} />
                          <AvatarFallback className="bg-zinc-200 text-[10px] text-zinc-600">
                            {post.authorName
                              .split(" ")
                              .map((s) => s[0])
                              .join("")
                              .slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <span>{post.authorName}</span>
                        <span aria-hidden>•</span>
                        <span>{post.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-zinc-900">
                  {post.category}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <StatusPill status={post.status} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-zinc-700">
                      <ThumbsUp className="size-4 text-rose-400" />
                      {formatEngagement(post.likes)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-zinc-700">
                      <MessageCircle className="size-4 text-orange-400" />
                      {post.comments}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3">
                  <div className="flex items-center justify-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9 rounded-full bg-green-100 text-green-500 hover:bg-green-200 hover:text-green-500"
                      aria-label="View post"
                    >
                      <Eye className="size-4" />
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
