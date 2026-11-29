import { loginValidationSchema } from "@/app/(auth)/login/loginValidation.schema";
import { registerValidationSchema } from "@/app/(auth)/signup/registerValidation.schema";
import { checkoutValidationSchema } from "@/app/checkout/checkoutValidation.schema";
import {
  passwordValidationSchema,
  profileValidationSchema,
} from "@/app/profile/profileValidation.schema";
import {
  forgotEmailValidationSchema,
  newPasswordValidationSchema,
  resetCodeValidationSchema,
} from "@/app/(auth)/forgot-password/forgotPasswordValidation.schema";
import { addressValidationSchema } from "@/app/profile/addresses/addressValidation.schema";
import * as zod from "zod";

export type From = "up" | "left" | "right" | "scale";
export type productCounts = Record<string, number>;
export type RegisterSchemaType = zod.infer<typeof registerValidationSchema>;
export type LoginSchemaType = zod.infer<typeof loginValidationSchema>;
export type CheckoutSchemaType = zod.infer<typeof checkoutValidationSchema>;
export type ProfileSchemaType = zod.infer<typeof profileValidationSchema>;
export type PasswordSchemaType = zod.infer<typeof passwordValidationSchema>;
export type ForgotEmailSchemaType = zod.infer<
  typeof forgotEmailValidationSchema
>;
export type ResetCodeSchemaType = zod.infer<typeof resetCodeValidationSchema>;
export type AddressSchemaType = zod.infer<typeof addressValidationSchema>;
export type NewPasswordSchemaType = zod.infer<
  typeof newPasswordValidationSchema
>;
