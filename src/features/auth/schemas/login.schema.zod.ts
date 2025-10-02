import z from "zod";
import { passwordRule } from "../../../shared/rules/password.rule";
import { emailRule } from "../../../shared/rules/email.rule";
import { otpRule } from "../../../shared/rules/otp.rule";

export const loginSchema = z.object({
  email: emailRule,
  password: passwordRule,
  otp: otpRule.optional(),
});
