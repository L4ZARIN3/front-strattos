import { z } from "zod";
import { emailRule } from "../../../shared/rules/email.rule";
import { phoneRule } from "../../../shared/rules/phone.rule";
import { passwordRule } from "../../../shared/rules/password.rule";
import { cpfRule } from "../../../shared/rules/cpf.rule";
import { zipCodeRule } from "../../../shared/rules/cep.rule";
import { birthDateRule } from "../../../shared/rules/birthdate.rule";
import { cnpjRule } from "../../../shared/rules/cnpj.rule";
import maskCPF from "../../../shared/masks/cpf.mask";
import maskCNPJ from "../../../shared/masks/cnpj.mask";

const individualSchema = z.object({
  type: z.literal("individual"),
  name: z.string()
    .min(3, "Nome é obrigatório"),
  email: emailRule,
  phone_number: phoneRule,
  password: passwordRule,
  password_confirmation: passwordRule,
  document: cpfRule,  
  zipCode: zipCodeRule,
  birthdate: birthDateRule,
}).refine((data) => data.password === data.password_confirmation, {
  message: "Senha e confirmação não conferem",
  path: ["password_confirmation"],
});

const businessSchema = z.object({
  type: z.literal("business"),
  name: z.string().min(3, "Nome é obrigatório"),
  email: emailRule,
  phone_number: phoneRule,
  password: passwordRule,
  password_confirmation: passwordRule,
  document: cnpjRule,
  zipCode: zipCodeRule,
  company_name: z.string().min(1, "Razão social obrigatória"),
  business_area: z.string().min(1, "Ramo de atuação obrigatório"),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Senha e confirmação não conferem",
  path: ["password_confirmation"],
});

export const formatDocument = (value: string, type: 'individual' | 'business'): string => {
  return type === 'individual' ? maskCPF(value) : maskCNPJ(value);
};

export const registerFormSchema = z.discriminatedUnion("type", [
  individualSchema,
  businessSchema,
]);

export type RegisterFormData = z.infer<typeof registerFormSchema>;
