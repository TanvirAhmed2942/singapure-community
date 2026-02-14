"use client";

import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import ChangePassword from "@/components/dashboard/profile/ChangePassword";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

const inputClassName =
  "h-10 w-full rounded-lg border-[1.5px] bg-white px-3 py-2 text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-2 outline-none";
const inputBase = "border-orange-200 focus-visible:border-orange-300 focus-visible:ring-orange-200/50";
const inputError = "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200/50";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ProfileFormValues = {
  fullName: string;
  email: string;
};

const defaultValues: ProfileFormValues = {
  fullName: "Alex Johnson",
  email: "alex.j@company-admin.com",
};

export default function MyProfile() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    defaultValues,
    mode: "onBlur",
  });

  const onProfileSubmit = (data: ProfileFormValues) => {
    console.log("Profile save:", data);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Profile Photo + General Information - one form */}
      <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-6">
        {/* Profile Photo */}
        <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-start">
          <div className="flex shrink-0">
            <div className="size-20 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100">
              <div className="flex size-full items-center justify-center text-zinc-400">
                <User className="size-10" />
              </div>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <h3 className="text-base font-semibold text-zinc-900">Profile Photo</h3>
            <p className="text-sm text-zinc-500">
              JPG or PNG, max 2MB. A clear face photo is recommended.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                className="border-orange-300 bg-white text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                onClick={() => fileInputRef.current?.click()}
              >
                Update Photo
              </Button>
              <button
                type="button"
                className="text-sm font-medium text-green-600 hover:text-green-700 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        </div>

        {/* General Information */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-base font-semibold text-zinc-900">
            General Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium text-zinc-900">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Alex Johnson"
                className={cn(inputClassName, errors.fullName ? inputError : inputBase)}
                {...register("fullName", {
                  required: "Full name is required",
                  minLength: { value: 2, message: "Name must be at least 2 characters" },
                })}
              />
              {errors.fullName && (
                <p className="text-sm text-red-500">{errors.fullName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-zinc-900">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="alex.j@company-admin.com"
                className={cn(inputClassName, errors.email ? inputError : inputBase)}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: emailRegex,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Save button for Profile Photo + General Information */}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            className="border-green-400 bg-white text-green-600 hover:bg-green-50 hover:text-green-700"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-linear-to-r from-[#FF7043] to-[#E64A19] text-white hover:opacity-90"
          >
            Save Changes
          </Button>
        </div>
      </form>

      {/* Change Password - separate component with its own form and save button */}
      <ChangePassword />
    </div>
  );
}
