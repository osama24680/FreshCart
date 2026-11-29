import * as zod from "zod";

export const profileValidationSchema = zod.object({
  name: zod
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name must be less than 50 characters"),
  email: zod.email("Enter a valid email address"),
  // Optional: empty means "keep the phone I have"
  phone: zod
    .string()
    .trim()
    .regex(
      /^(01[0125][0-9]{8})?$/,
      "Enter an Egyptian mobile number, e.g. 01012345678",
    ),
});

export const passwordValidationSchema = zod
  .object({
    currentPassword: zod.string().nonempty("Enter your current password"),
    // Same rule as signup, so a new password is as strong as a first one
    password: zod
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "At least 8 characters with an uppercase, a lowercase, a number and a symbol",
      ),
    rePassword: zod.string().nonempty("Please confirm your new password"),
  })
  .refine((values) => values.password === values.rePassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
  })
  .refine((values) => values.password !== values.currentPassword, {
    error: "The new password must be different from the current one",
    path: ["password"],
  });
