"use client";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { LoaderCircle, Mail, Phone, Save, UserRound } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ProfileSchemaType } from "@/types";
import { updateLoggedUserData } from "@/services/actions/user.actions";
import { profileValidationSchema } from "./profileValidation.schema";
import {
  cardClass,
  inputClass,
  inputIconClass,
  labelClass,
} from "./formStyles";

interface IProps {
  name: string;
  email: string;
  userId: string;
}

const ProfileForm = ({ name, email, userId }: IProps) => {
  const router = useRouter();
  const { update } = useSession();

  const form = useForm<ProfileSchemaType>({
    defaultValues: { name, email, phone: "" },
    resolver: zodResolver(profileValidationSchema),
  });
  const { control, handleSubmit, formState, reset } = form;

  async function saveProfile(data: ProfileSchemaType) {
    // Send only what changed: the API refuses the same email again
    // ("E-mail already in use"), and an empty phone means "keep mine"
    const changes = {
      name: data.name !== name ? data.name : undefined,
      email: data.email !== email ? data.email : undefined,
      phone: data.phone || undefined,
    };
    if (!changes.name && !changes.email && !changes.phone) {
      toast("Nothing to update", { icon: "ℹ️", id: "profile" });
      return;
    }

    const toastId = toast.loading("Saving your changes...", { id: "profile" });
    const result = await updateLoggedUserData(changes);

    if (!result.ok) {
      toast.error(result.message ?? "Could not save your changes", {
        id: toastId,
      });
      return;
    }

    // Put the new name/email in the session cookie, so the Navbar updates too
    await update({ name: data.name, email: data.email });
    toast.success("Profile updated ✨", { id: toastId });
    reset({ ...data, phone: "" }); // the form is "clean" again
    router.refresh();
  }

  return (
    <section className={cardClass}>
      <form method="post" onSubmit={handleSubmit(saveProfile)} className="p-6">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <UserRound className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-semibold text-gray-800">Profile Information</h3>
            <p className="text-sm text-gray-500">
              Update your personal details
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className={labelClass}>
                  Full Name
                </FieldLabel>
                <div className="relative">
                  <UserRound className={inputIconClass} aria-hidden="true" />
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Your name"
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className={labelClass}>
                  Email Address
                </FieldLabel>
                <div className="relative">
                  <Mail className={inputIconClass} aria-hidden="true" />
                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-2">
                <FieldLabel htmlFor={field.name} className={labelClass}>
                  Phone Number{" "}
                  <span className="font-normal text-gray-400">
                    (leave empty to keep it)
                  </span>
                </FieldLabel>
                <div className="relative">
                  <Phone className={inputIconClass} aria-hidden="true" />
                  <Input
                    {...field}
                    id={field.name}
                    type="tel"
                    inputMode="numeric"
                    aria-invalid={fieldState.invalid}
                    placeholder="01xxxxxxxxx"
                    autoComplete="tel-national"
                    className={inputClass}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <button
          type="submit"
          disabled={formState.isSubmitting || !formState.isDirty}
          className="group mt-6 flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 active:scale-[0.98] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {formState.isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4 transition-transform group-hover:scale-110" />
          )}
          {formState.isSubmitting ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {/* Read-only info from the session */}
      <div className="border-t border-gray-100 bg-gray-50/70 px-6 py-5">
        <h3 className="mb-3 font-semibold text-gray-800">
          Account Information
        </h3>
        <dl className="space-y-2 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">User ID</dt>
            <dd className="truncate font-mono text-xs text-gray-600">
              {userId || "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-gray-500">Role</dt>
            <dd className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
              User
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default ProfileForm;
