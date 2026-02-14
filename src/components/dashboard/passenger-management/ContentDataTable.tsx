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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { IoCheckmarkOutline } from "react-icons/io5";
import PageLimit, { type PaginationData } from "@/components/common/pagelimit/PageLimit";
import { MdOutlineBlock } from "react-icons/md";

export type PassengerStatus = "active" | "blocked" | "inactive";

export type Passenger = {
  id: string;
  name: string;
  email: string;
  status: PassengerStatus;
  joinDate: string;
};

type PassengerDataTableProps = {
  passengers?: Passenger[];
  className?: string;
};

const STATUS_OPTIONS = [
  { value: "all", label: "Status" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Banned" },
  { value: "inactive", label: "Inactive" },
];

function StatusPill({ status }: { status: PassengerStatus }) {
  const isActive = status === "active";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium max-w-24 min-w-18 justify-center truncate tracking-wider ",
        isActive
          ? "bg-green-100 text-green-500"
          : "bg-red-100 text-red-500"
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          isActive ? "bg-green-500" : "bg-red-500"
        )}
        aria-hidden
      />
      {status === "active" ? "Active" : status === "blocked" ? "Banned" : "Inactive"}
    </span>
  );
}

const defaultPassengers: Passenger[] = [
  { id: "1", name: "Sarah Wilson", email: "sarah.w@example.com", status: "active", joinDate: "Oct 12, 2025" },
  { id: "2", name: "James Martinez", email: "james.m@example.com", status: "blocked", joinDate: "Oct 11, 2025" },
  { id: "3", name: "Emma Thompson", email: "emma.t@example.com", status: "active", joinDate: "Oct 10, 2025" },
  { id: "4", name: "David Lee", email: "david.l@example.com", status: "blocked", joinDate: "Oct 9, 2025" },
  { id: "5", name: "Olivia Brown", email: "olivia.b@example.com", status: "active", joinDate: "Oct 8, 2025" },
  { id: "6", name: "Michael Davis", email: "michael.d@example.com", status: "active", joinDate: "Oct 7, 2025" },
  { id: "7", name: "Sophia Garcia", email: "sophia.g@example.com", status: "blocked", joinDate: "Oct 6, 2025" },
  { id: "8", name: "William Clark", email: "william.c@example.com", status: "active", joinDate: "Oct 5, 2025" },
  { id: "9", name: "Isabella White", email: "isabella.w@example.com", status: "active", joinDate: "Oct 4, 2025" },
  { id: "10", name: "Ethan Harris", email: "ethan.h@example.com", status: "blocked", joinDate: "Oct 3, 2025" },
  { id: "11", name: "Mia Robinson", email: "mia.r@example.com", status: "active", joinDate: "Oct 2, 2025" },
  { id: "12", name: "Alexander Young", email: "alex.y@example.com", status: "active", joinDate: "Oct 1, 2025" },
];

const PAGE_SIZE = 9;

export default function PassengerDataTable({
  passengers = defaultPassengers,
  className,
}: PassengerDataTableProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    let list = passengers.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (statusFilter !== "all") {
      list = list.filter((p) => p.status === statusFilter);
    }
    return list;
  }, [passengers, searchQuery, statusFilter]);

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
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            className="h-10 w-full rounded-lg border-[1.5px] border-orange-200 bg-white pl-9 pr-4 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-orange-200"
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
          <SelectTrigger className="h-10 w-[130px] rounded-lg border-[1.5px] border-orange-200 bg-white text-zinc-900">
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
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                User Name
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Email Address
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Status
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900">
                Join Date
              </TableHead>
              <TableHead className="px-4 py-3 text-sm font-semibold text-zinc-900 text-center">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageData.map((passenger) => (
              <TableRow
                key={passenger.id}
                className="border-b border-zinc-100 bg-white hover:bg-zinc-50/50"
              >
                <TableCell className="px-4 py-3 text-sm font-medium text-zinc-900">
                  {passenger.name}
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-zinc-700">
                  {passenger.email}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <StatusPill status={passenger.status} />
                </TableCell>
                <TableCell className="px-4 py-3 text-sm text-zinc-700">
                  {passenger.joinDate}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-9 rounded-lg bg-green-100 text-green-500 hover:bg-green-200 hover:text-green-500"
                      aria-label="Approve"
                    >
                      <IoCheckmarkOutline className="size-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-9 rounded-lg bg-red-100 text-red-500 hover:bg-red-200 hover:text-red-500"
                      aria-label="Deny"
                    >
                      <MdOutlineBlock className="size-5" />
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
