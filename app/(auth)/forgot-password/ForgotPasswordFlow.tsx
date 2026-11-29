"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  ForgotEmailSchemaType,
  NewPasswordSchemaType,
  ResetCodeSchemaType,
} from "@/types";
import {
  forgetPassword,
  resetPassword,
  verifyResetCode,
} from "@/api/actions/auth.actions";
import {
  forgotEmailValidationSchema,
  newPasswordValidationSchema,
  resetCodeValidationSchema,
} from "./forgotPasswordValidation.schema";

type Step = "email" | "code" | "password";
const steps: { key: Step; Icon: typeof Mail }[] = [
  { key: "email", Icon: Mail },
  { key: "code", Icon: KeyRound },
  { key: "password", Icon: Lock },
];

// ===== Shared styles (same family as the login page) =====
const labelClass = "text-sm font-semibold text-gray-700";
const inputClass =
  "h-12 rounded-xl border-2 border-gray-200 bg-white pl-11 text-base placeholder:text-gray-400 focus-visible:border-primary-500 focus-visible:ring-primary-500/20 md:text-base";
const inputIconClass =
  "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gray-400";
const submitClass =
  "group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-600 text-lg font-semibold text-white shadow-lg shadow-primary-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60";
const textLinkClass =
  "group mx-auto flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700";

const Spinner = () => (
  <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
);

// ===== Step indicator: done = check, current = ring, next = grey =====
const Stepper = ({ current }: { current: Step }) => {
  const currentIndex = steps.findIndex((s) => s.key === current);
  return (
    <ol className="mx-auto mb-8 flex w-fit items-center" aria-label="Progress">
      {steps.map(({ key, Icon }, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <li key={key} className="flex items-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-0.5 w-12 transition-colors duration-500 sm:w-16",
                  i <= currentIndex ? "bg-primary-500" : "bg-gray-200",
                )}
              />
            )}
            <span
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex size-9 items-center justify-center rounded-full transition-all duration-500",
                done && "bg-primary-600 text-white",
                active &&
                  "bg-primary-600 text-white ring-4 ring-primary-100 motion-safe:animate-pop",
                !done && !active && "bg-gray-100 text-gray-400",
              )}
            >
              {done ? (
                <Check className="size-4" strokeWidth={3} />
              ) : (
                <Icon className="size-4" />
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

// ===== Step 1: email =====
const EmailStep = ({ onSent }: { onSent: (email: string) => void }) => {
  const form = useForm<ForgotEmailSchemaType>({
    defaultValues: { email: "" },
    resolver: zodResolver(forgotEmailValidationSchema),
  });
  const { control, handleSubmit, formState, setError } = form;

  async function sendCode({ email }: ForgotEmailSchemaType) {
    const result = await forgetPassword(email);
    if (!result.ok) {
      setError("email", {
        message:
          result.message ?? "We couldn't find an account with this email",
      });
      return;
    }
    toast.success("Code sent! Check your inbox 📬", { id: "reset" });
    onSent(email);
  }

  return (
    <form method="post" onSubmit={handleSubmit(sendCode)} className="space-y-6">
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
                placeholder="Enter your email address"
                autoComplete="email"
                className={inputClass}
              />
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <button
        type="submit"
        disabled={formState.isSubmitting}
        className={submitClass}
      >
        {formState.isSubmitting ? <Spinner /> : <Mail className="size-5" />}
        {formState.isSubmitting ? "Sending..." : "Send Reset Code"}
      </button>
      <Link href="/login" className={textLinkClass}>
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        Back to Sign In
      </Link>
    </form>
  );
};

// ===== Step 2: 6-digit code =====
const RESEND_AFTER = 60; // seconds

const CodeStep = ({
  email,
  onVerified,
  onChangeEmail,
}: {
  email: string;
  onVerified: () => void;
  onChangeEmail: () => void;
}) => {
  const [cooldown, setCooldown] = useState(RESEND_AFTER);
  const [isResending, setIsResending] = useState(false);

  // Count down to 0, one second at a time
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const form = useForm<ResetCodeSchemaType>({
    defaultValues: { resetCode: "" },
    resolver: zodResolver(resetCodeValidationSchema),
  });
  const { control, handleSubmit, formState, setError } = form;

  async function checkCode({ resetCode }: ResetCodeSchemaType) {
    const result = await verifyResetCode(resetCode);
    if (!result.ok) {
      setError("resetCode", {
        message: result.message ?? "This code is wrong or has expired",
      });
      return;
    }
    toast.success("Code verified ✔", { id: "reset" });
    onVerified();
  }

  async function resend() {
    setIsResending(true);
    const result = await forgetPassword(email);
    setIsResending(false);
    if (result.ok) {
      toast.success("A new code is on its way 📬", { id: "reset" });
      setCooldown(RESEND_AFTER);
    } else {
      toast.error(result.message ?? "Could not resend the code", {
        id: "reset",
      });
    }
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit(checkCode)}
      className="space-y-6"
    >
      <Controller
        control={control}
        name="resetCode"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="gap-2">
            <FieldLabel htmlFor={field.name} className={labelClass}>
              Verification Code
            </FieldLabel>
            <Input
              {...field}
              // digits only, 6 at most
              onChange={(e) =>
                field.onChange(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              id={field.name}
              inputMode="numeric"
              aria-invalid={fieldState.invalid}
              placeholder="••••••"
              autoComplete="one-time-code"
              className="h-14 rounded-xl border-2 border-gray-200 bg-white text-center font-mono text-2xl tracking-[0.6em] placeholder:tracking-[0.6em] placeholder:text-gray-300 focus-visible:border-primary-500 focus-visible:ring-primary-500/20 md:text-2xl"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <p className="text-center text-sm text-gray-500">
        Didn&apos;t receive the code?{" "}
        {cooldown > 0 ? (
          <span className="font-medium text-gray-400">
            Resend in {cooldown}s
          </span>
        ) : (
          <button
            type="button"
            onClick={resend}
            disabled={isResending}
            className="font-semibold text-primary-600 hover:text-primary-700 disabled:opacity-60"
          >
            {isResending ? "Sending..." : "Resend Code"}
          </button>
        )}
      </p>

      <button
        type="submit"
        disabled={formState.isSubmitting}
        className={submitClass}
      >
        {formState.isSubmitting ? (
          <Spinner />
        ) : (
          <ShieldCheck className="size-5" />
        )}
        {formState.isSubmitting ? "Verifying..." : "Verify Code"}
      </button>
      <button type="button" onClick={onChangeEmail} className={textLinkClass}>
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        Change email address
      </button>
    </form>
  );
};

// ===== Step 3: new password =====
const PasswordStep = ({ email }: { email: string }) => {
  const router = useRouter();
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const form = useForm<NewPasswordSchemaType>({
    defaultValues: { newPassword: "", rePassword: "" },
    resolver: zodResolver(newPasswordValidationSchema),
  });
  const { control, handleSubmit, formState } = form;

  async function savePassword({ newPassword }: NewPasswordSchemaType) {
    const result = await resetPassword(email, newPassword);
    if (!result.ok) {
      toast.error(result.message ?? "Could not reset the password", {
        id: "reset",
      });
      return;
    }
    toast.success("Password reset! Sign in with your new password 🔐", {
      id: "reset",
      duration: 6000,
    });
    router.push("/login");
  }

  const fields = [
    {
      name: "newPassword",
      label: "New Password",
      placeholder: "Enter new password",
    },
    {
      name: "rePassword",
      label: "Confirm Password",
      placeholder: "Confirm new password",
    },
  ] as const;

  return (
    <form
      method="post"
      onSubmit={handleSubmit(savePassword)}
      className="space-y-6"
    >
      {/* Hidden username field: lets password managers save the new password for this email */}
      <input
        type="email"
        value={email}
        autoComplete="username"
        readOnly
        hidden
      />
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
                  <Lock className={inputIconClass} aria-hidden="true" />
                  <Input
                    {...field}
                    id={field.name}
                    type={shown ? "text" : "password"}
                    aria-invalid={fieldState.invalid}
                    placeholder={item.placeholder}
                    autoComplete="new-password"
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
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            );
          }}
        />
      ))}
      <button
        type="submit"
        disabled={formState.isSubmitting}
        className={submitClass}
      >
        {formState.isSubmitting ? <Spinner /> : <Lock className="size-5" />}
        {formState.isSubmitting ? "Saving..." : "Reset Password"}
      </button>
    </form>
  );
};

// ===== The card: title + stepper + the current step =====
const titles: Record<Step, { title: string; text: (email: string) => string }> =
  {
    email: {
      title: "Forgot Password?",
      text: () => "No worries, we'll send you a reset code",
    },
    code: {
      title: "Check Your Email",
      text: (email) => `Enter the 6-digit code sent to ${email}`,
    },
    password: {
      title: "Create New Password",
      text: () => "Your new password must be different from previous passwords",
    },
  };

const ForgotPasswordFlow = () => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const { title, text } = titles[step];

  return (
    <div className="rounded-2xl bg-white p-8 shadow-xl lg:p-12">
      <div className="mb-6 text-center">
        <p className="mb-4 text-3xl font-bold text-primary-600">
          Fresh<span className="text-gray-800">Cart</span>
        </p>
        <h1 className="mb-2 text-2xl font-bold text-gray-800">{title}</h1>
        <p className="text-gray-600">{text(email)}</p>
      </div>

      <Stepper current={step} />

      {/* key: each step fades in when it appears */}
      <div
        key={step}
        className="animate-in fade-in slide-in-from-right-4 duration-300"
      >
        {step === "email" && (
          <EmailStep
            onSent={(sentTo) => {
              setEmail(sentTo);
              setStep("code");
            }}
          />
        )}
        {step === "code" && (
          <CodeStep
            email={email}
            onVerified={() => setStep("password")}
            onChangeEmail={() => setStep("email")}
          />
        )}
        {step === "password" && <PasswordStep email={email} />}
      </div>

      {step === "email" && (
        <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-600">
          Remember your password?
          <Link
            href="/login"
            className="ms-2 font-semibold text-primary-600 hover:text-primary-700"
          >
            Sign In
          </Link>
        </p>
      )}
    </div>
  );
};

export default ForgotPasswordFlow;
