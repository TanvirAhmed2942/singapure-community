"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CloudUpload } from "lucide-react";

type CreateNotificationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit?: (data: { title: string; bodyText: string; mediaFile?: File | null }) => void;
};

const defaultBodyText =
  "Grab the hottest styles before they vanish. Use code SUMMER40 at checkout for an extra discount. Valid until midnight!";

export default function CreateNotificationModal({
  open,
  onOpenChange,
  onSubmit,
}: CreateNotificationModalProps) {
  const [title, setTitle] = React.useState("");
  const [bodyText, setBodyText] = React.useState(defaultBodyText);
  const [mediaFile, setMediaFile] = React.useState<File | null>(null);
  const [dragOver, setDragOver] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setTitle("");
      setBodyText(defaultBodyText);
      setMediaFile(null);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({ title, bodyText, mediaFile: mediaFile ?? undefined });
    onOpenChange(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && /^image\/(png|jpeg|jpg|svg\+xml)/.test(file.type)) {
      setMediaFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setMediaFile(file);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="max-w-md rounded-xl border border-zinc-200 bg-white p-0 shadow-xl"
      >
        <DialogHeader className="border-b border-zinc-100 px-6 pt-6 pb-4">
          <DialogTitle className="text-left text-lg font-semibold text-zinc-900">
            Create New Notification
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">
              Notification Title
            </Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter notification title here..."
              className="rounded-lg border-[1.5px] border-orange-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-200/50"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">
              Body Text
            </Label>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder="Enter notification body text..."
              rows={4}
              className={cn(
                "w-full min-w-0 rounded-lg border-[1.5px] border-orange-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-colors",
                "focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-200/50"
              )}
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">
              Media Attachment (Optional)
            </Label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 transition-colors",
                dragOver ? "border-orange-400 bg-orange-50/50" : "border-orange-200 bg-white"
              )}
            >
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
                onChange={handleFileInput}
                className="sr-only"
                id="notification-media-upload"
              />
              <label
                htmlFor="notification-media-upload"
                className="flex cursor-pointer flex-col items-center gap-2"
              >
                <CloudUpload className="size-10 text-green-500" />
                <span className="text-sm font-medium text-zinc-600">
                  Drag and drop or click to upload
                </span>
                <span className="text-xs text-zinc-500">
                  PNG, JPG or SVG (Max. 800x400px)
                </span>
              </label>
              {mediaFile && (
                <p className="text-xs text-zinc-600">{mediaFile.name}</p>
              )}
            </div>
          </div>

          <DialogFooter className="flex-row justify-end gap-2 border-t border-zinc-100 pt-5 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="border-red-200 bg-white text-zinc-700 hover:bg-red-50"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-linear-to-r  from-[#FF9A8B] to-[#FFA07A] text-white opacity-90 hover:opacity-100"
            >
              Send New Notification
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
