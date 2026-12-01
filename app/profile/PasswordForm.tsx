"use client";
import { navigateWithToast } from "@/app/_components/AppToaster/flashToast";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Eye, EyeOff, KeyRound, LoaderCircle, Lock } from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordSchemaType } from "@/types";
import { updateLoggedUserPassword } from "@/services/actions/user.actions";
import { passwordValidationSchema } from "./profileValidation.schema";
import {
  cardClass,
  inputClass,
  inputIconClass,
  labelClass,
} from "./formStyles";

const fields = [
  {
    name: "currentPassword",
    label: "Current Password",
    placeholder: "Enter your current password",
    autoComplete: "current-password",
  },
  {
    name: "password",
    label: "New Password",
    placeholder: "Enter your new password",
    autoComplete: "new-password",
    hint: "At least 8 characters with an uppercase, a lowercase, a number and a symbol",
  },
  {
    name: "rePassword",
    label: "Confirm New Password",
    placeholder: "Confirm your new password",
    autoComplete: "new-password",
  },
] as const;

const PasswordForm = () => {
  // Which fields show their text (each eye button is separate)
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const form = useForm<PasswordSchemaType>({
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
    resolver: zodResolver(passwordValidationSchema),
  });
  const { control, handleSubmit, formState, setError } = form;

  async function changePassword(data: PasswordSchemaType) {
    const toastId = toast.loading("Updating your password...");
    const result = await updateLoggedUserPassword(data);

    if (!result.ok) {
      toast.dismiss(toastId);
      // Most failures are a wrong current password: show it on that field
      setError("currentPassword", {
        message: result.message ?? "Could not change the password",
      });
      return;
    }

    // The API ends the old login when the password changes, so sign in again
    toast.dismiss(toastId);
    await signOut({ redirect: false });
    // Full page load, so the Navbar forgets the old login too
    navigateWithToast("/login", {
      message: "Password changed. Please sign in with your new password 🔐",
    });
  }

  return (
    <section className={cardClass}>
      <form
        method="post"
        onSubmit={handleSubmit(changePassword)}
        className="p-6"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <Lock className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-semibold text-gray-800">Change Password</h3>
            <p className="text-sm text-gray-500">
              Update your account password
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {fields.map((item) => (
            <Controller
              key={item.name}
              control={control}
              name={item.name}
              render={({ field, fieldState }) => {
                const shown = visible[item.name];
                return (
                  <Field data-invalid={fieldState.invalid} className="gap-2">
                    <FieldLabel htmlFor={field.name} className={labelClass}>
                      {item.label}
                    </FieldLabel>
                    <div className="relative">
                      <KeyRound className={inputIconClass} aria-hidden="true" />
                      <Input
                        {...field}
                        id={field.name}
                        type={shown ? "text" : "password"}
                        aria-invalid={fieldState.invalid}
                        placeholder={item.placeholder}
                        autoComplete={item.autoComplete}
                        className={`${inputClass} pr-12`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setVisible({ ...visible, [item.name]: !shown })
                        }
                        aria-label={shown ? "Hide password" : "Show password"}
                        aria-pressed={shown}
                        className="absolute top-1/2 right-3 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                      >
                        {shown ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </button>
                    </div>
                    {"hint" in item && !fieldState.invalid && (
                      <FieldDescription className="text-xs text-gray-500">
                        {item.hint}
                      </FieldDescription>
                    )}
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                );
              }}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={formState.isSubmitting}
          className="group mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.98] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formState.isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Lock className="size-4 transition-transform group-hover:-rotate-12" />
          )}
          {formState.isSubmitting ? "Updating..." : "Change Password"}
        </button>
      </form>
    </section>
  );
};

export default PasswordForm;
