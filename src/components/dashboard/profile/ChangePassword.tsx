"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const inputBase =
  "h-10 w-full rounded-lg border-[1.5px] bg-white px-3 py-2 text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-2 outline-none border-orange-200 focus-visible:border-orange-300 focus-visible:ring-orange-200/50";
const inputError =
  "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200/50";

type ChangePasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const defaultValues: ChangePasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function ChangePassword() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<ChangePasswordFormValues>({
    defaultValues,
    mode: "onChange",
  });

  const currentPassword = watch("currentPassword");
  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");
  const isAllEmpty = !currentPassword && !newPassword && !confirmPassword;
  const isSaveDisabled = !isValid || isAllEmpty;

  const onSubmit = (data: ChangePasswordFormValues) => {
    console.log("Change password:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
    >
      <h3 className="mb-4 text-base font-semibold text-zinc-900">
        Change Password
      </h3>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="currentPassword" className="text-sm font-medium text-zinc-900">
            Current Password
          </Label>
          <div className="relative">
            <Input
              id="currentPassword"
              type={showCurrent ? "text" : "password"}
              placeholder="Enter current password"
              className={cn(inputBase, errors.currentPassword && inputError)}
              {...register("currentPassword", {
                validate: (value, formValues) => {
                  if (formValues.newPassword && !value) {
                    return "Current password is required to set a new password";
                  }
                  return true;
                },
              })}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-zinc-500 hover:bg-transparent hover:text-zinc-700"
              onClick={() => setShowCurrent(!showCurrent)}
              aria-label={showCurrent ? "Hide password" : "Show password"}
            >
              {showCurrent ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          </div>
          {errors.currentPassword?.message && (
            <p className="text-sm text-red-500">{String(errors.currentPassword.message)}</p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="newPassword" className="text-sm font-medium text-zinc-900">
              New Password
            </Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showNew ? "text" : "password"}
                placeholder="Enter new password"
                className={cn(inputBase, errors.newPassword && inputError)}
                {...register("newPassword", {
                  validate: (value, formValues) => {
                    if (formValues.currentPassword && !value) {
                      return "New password is required";
                    }
                    if (value && value.length < 6) {
                      return "Password must be at least 6 characters";
                    }
                    return true;
                  },
                })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-zinc-500 hover:bg-transparent hover:text-zinc-700"
                onClick={() => setShowNew(!showNew)}
                aria-label={showNew ? "Hide password" : "Show password"}
              >
                {showNew ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
            {errors.newPassword?.message && (
              <p className="text-sm text-red-500">{String(errors.newPassword.message)}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-zinc-900">
              Confirm New Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Enter confirm new password"
                className={cn(inputBase, errors.confirmPassword && inputError)}
                {...register("confirmPassword", {
                  validate: (value) => {
                    if (newPassword && value !== newPassword) {
                      return "Passwords must match";
                    }
                    return true;
                  },
                })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-zinc-500 hover:bg-transparent hover:text-zinc-700"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
            {errors.confirmPassword?.message && (
              <p className="text-sm text-red-500">{String(errors.confirmPassword.message)}</p>
            )}
          </div>
        </div>
      </div>

      {/* Save button for Change Password */}
      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="border-green-400 bg-white text-green-600 hover:bg-green-50 hover:text-green-700"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSaveDisabled}
          className="bg-linear-to-r from-[#FF7043] to-[#E64A19] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save Changes
        </Button>
      </div>
    </form>
  );
}
