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
import type { Category, CategoryStatus } from "./CategoryTable";

type AddEditCategoryModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "add" | "edit";
  category?: Category | null;
  onSave?: (data: { name: string; status: CategoryStatus; imageFile?: File | null }) => void;
};

const defaultForm = {
  name: "",
  status: "active" as CategoryStatus,
  imageFile: null as File | null,
};

export default function AddEditCategoryModal({
  open,
  onOpenChange,
  mode,
  category = null,
  onSave,
}: AddEditCategoryModalProps) {
  const [name, setName] = React.useState(defaultForm.name);
  const [status, setStatus] = React.useState<CategoryStatus>(defaultForm.status);
  const [imageFile, setImageFile] = React.useState<File | null>(defaultForm.imageFile);
  const [dragOver, setDragOver] = React.useState(false);

  const isAdd = mode === "add";
  const title = isAdd ? "Add New Category" : "Edit Category";

  React.useEffect(() => {
    if (open) {
      if (category) {
        setName(category.name);
        setStatus(category.status);
        setImageFile(null);
      } else {
        setName(defaultForm.name);
        setStatus(defaultForm.status);
        setImageFile(defaultForm.imageFile);
      }
    }
  }, [open, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave?.({ name, status, imageFile: imageFile ?? undefined });
    onOpenChange(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && /^image\/(png|jpeg|jpg|svg\+xml)/.test(file.type)) {
      setImageFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImageFile(file);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="max-w-md rounded-xl border border-zinc-200 bg-white p-0 shadow-xl"
      >
        <DialogHeader className="border-b border-zinc-100 px-6 pt-6 pb-4">
          <DialogTitle className="text-left text-lg font-semibold text-zinc-900">
            {title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">Category Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your category name here..."
              className="rounded-lg border-[1.5px] border-orange-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:border-orange-300 focus-visible:ring-orange-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">
              Category Icon / Image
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
                id="category-icon-upload"
              />
              <label
                htmlFor="category-icon-upload"
                className="flex cursor-pointer flex-col items-center gap-2"
              >
                <CloudUpload className="size-10 text-[#5BC0C0]" />
                <span className="text-sm font-medium text-zinc-600">
                  Drag and drop or click to upload
                </span>
                <span className="text-xs text-zinc-500">
                  PNG, JPG or SVG (Max. 800x400px)
                </span>
              </label>
              {imageFile && (
                <p className="text-xs text-zinc-600">{imageFile.name}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-900">
              Visibility Status
            </Label>
            <p className="text-xs text-zinc-500">
              Determine if this category is visible on the storefront.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={status === "active"}
                onClick={() => setStatus(status === "active" ? "hidden" : "active")}
                className={cn(
                  "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2",
                  status === "active" ? "bg-orange-500" : "bg-zinc-200"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block size-5 translate-y-0.5 rounded-full bg-white shadow transition-transform",
                    status === "active" ? "translate-x-6" : "translate-x-0.5"
                  )}
                />
              </button>
              <span className="text-sm font-medium text-zinc-700">
                {status === "active" ? "Active" : "Hidden"}
              </span>
            </div>
          </div>

          <DialogFooter className="flex-row justify-end gap-2 border-t border-zinc-100 pt-5 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="border-zinc-300 text-zinc-700 hover:bg-zinc-100"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-linear-to-r from-[#FF9A8B] to-[#FFA07A] hover:from-[#FF7043] hover:to-[#E64A19] text-white hover:opacity-90"
            >
              {isAdd ? "Save Category" : "Update Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
