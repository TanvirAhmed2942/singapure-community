"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import SmallPageInfo from "@/components/common/smallPageInfo/smallPageInfo";
import PushNotificationsStats from "./PushNotificationsStats";
import CreateNotificationModal from "./CreateNotificationModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, Eye } from "lucide-react";
import PageLimit, { type PaginationData } from "@/components/common/pagelimit/PageLimit";

export type NotificationStatus = "sent" | "pending" | "failed";

export type Notification = {
  id: string;
  title: string;
  subtitle: string;
  recipients: string;
  status: NotificationStatus;
  dateSent: string;
};

const defaultNotifications: Notification[] = [
  {
    id: "1",
    title: "Summer Season Special Offer",
    subtitle: "Get 20% off on all items this wee..",
    recipients: "All Users",
    status: "failed",
    dateSent: "Oct 12, 2025",
  },
  {
    id: "2",
    title: "Summer Season Special Offer",
    subtitle: "Get 20% off on all items this wee..",
    recipients: "All Users",
    status: "sent",
    dateSent: "Oct 12, 2025",
  },
  {
    id: "3",
    title: "Summer Season Special Offer",
    subtitle: "Get 20% off on all items this wee..",
    recipients: "All Users",
    status: "sent",
    dateSent: "Oct 12, 2025",
  },
  {
    id: "4",
    title: "Summer Season Special Offer",
    subtitle: "Get 20% off on all items this wee..",
    recipients: "All Users",
    status: "sent",
    dateSent: "Oct 12, 2025",
  },
  {
    id: "5",
    title: "Summer Season Special Offer",
    subtitle: "Get 20% off on all items this wee..",
    recipients: "All Users",
    status: "sent",
    dateSent: "Oct 12, 2025",
  },
];

const PAGE_SIZE = 9;

function StatusPill({ status }: { status: NotificationStatus }) {
  const isSent = status === "sent";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        isSent ? "bg-green-100 text-green-500" : "bg-zinc-200 text-zinc-600"
      )}
    >
      <span
        className={cn(
          "size-1.5 shrink-0 rounded-full",
          isSent ? "bg-green-500" : "bg-zinc-500"
        )}
        aria-hidden
      />
      {status === "sent" ? "Sent" : status === "pending" ? "Pending" : "Failed"}
    </span>
  );
}

export default function PushNotificationsLayout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    pageSize: PAGE_SIZE,
    totalCount: 120,
  });

  const filtered = React.useMemo(() => {
    return defaultNotifications.filter(
      (n) =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.recipients.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleCreateNotification = (data: {
    title: string;
    bodyText: string;
    mediaFile?: File | null;
  }) => {
    console.log("Create notification:", data);
  };

  return (
    <div className="space-y-6">
      <SmallPageInfo
        title="Push Notifications"
        description="Send important updates, alerts, and announcements to drivers and passengers."
      />

      <PushNotificationsStats />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search categories or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-lg border-[1.5px] border-zinc-200 bg-white pl-9 pr-4 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-200/50"
          />
        </div>
        <Button
          onClick={() => setModalOpen(true)}
          className="bg-linear-to-r from-[#FF9A8B] to-[#FFA07A] hover:from-[#FF7043] hover:to-[#E64A19] text-white hover:opacity-90"
        >
          <Plus className="size-4" />
          Create New Notification
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-200 bg-[#E8F4FA] hover:bg-[#E8F4FA]">
              <TableHead className="font-semibold text-zinc-900">
                Notification Title
              </TableHead>
              <TableHead className="font-semibold text-zinc-900">
                Recipients
              </TableHead>
              <TableHead className="font-semibold text-zinc-900">Status</TableHead>
              <TableHead className="font-semibold text-zinc-900">
                Date Sent
              </TableHead>
              <TableHead className="font-semibold text-zinc-900">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((notification) => (
              <TableRow
                key={notification.id}
                className="border-zinc-100 hover:bg-zinc-50/50"
              >
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-zinc-900">
                      {notification.title}
                    </span>
                    <span className="text-sm text-zinc-500">
                      {notification.subtitle}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-zinc-700">
                  {notification.recipients}
                </TableCell>
                <TableCell>
                  <StatusPill status={notification.status} />
                </TableCell>
                <TableCell className="text-zinc-700">
                  {notification.dateSent}
                </TableCell>
                <TableCell>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-9 rounded-full bg-green-100 text-green-500 hover:bg-green-200 hover:text-green-500"
                    aria-label="View details"
                  >
                    <Eye className="size-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PageLimit
          pagination={pagination}
          onPaginationChange={setPagination}
          compact
        />
      </div>

      <CreateNotificationModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSubmit={handleCreateNotification}
      />
    </div>
  );
}
