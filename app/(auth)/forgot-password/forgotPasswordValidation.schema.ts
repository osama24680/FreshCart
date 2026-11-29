import * as zod from "zod";

// Step 1
export const forgotEmailValidationSchema = zod.object({
  email: zod.email("Enter a valid email address"),
});

// Step 2: the code in the email is 6 digits
export const resetCodeValidationSchema = zod.object({
  resetCode: zod
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code from your email"),
});

// Step 3: same strength rule as signup
export const newPasswordValidationSchema = zod
  .object({
    newPassword: zod
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "At least 8 characters with an uppercase, a lowercase, a number and a symbol",
      ),
    rePassword: zod.string().nonempty("Please confirm your new password"),
  })
  .refine((values) => values.newPassword === values.rePassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
  });
