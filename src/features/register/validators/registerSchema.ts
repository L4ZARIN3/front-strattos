import { z } from "zod";
import { formatCPF } from "../masks/cpf.mask";
import { formatCNPJ } from "../masks/cnpj.mask";
import { isValidPhone } from "./phone.validator";
import { isValidCEP } from "./cep.validator";
import { isValidCPF } from "./cpf.validator";
import { isValidCNPJ } from "./cnpj.validator";

const individualSchema = z.object({
  type: z.literal("individual"),
  name: z.string()
    .min(3, "Nome é obrigatório"),
  email: z.string()
    .email("Email inválido"),
  phone_number: z.string()
    .min(10, "Telefone inválido")
    .refine(isValidPhone, 'Formato de telefone inválido'),
  password: z.string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Senha deve conter pelo menos uma letra minúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
  password_confirmation: z.string()
    .min(8, "Confirmação inválida"),
  document: z.string()
    .min(11, "CPF inválido")
    .refine((val) => val.length === 0 || isValidCPF(val), 'CPF inválido'),
  zipCode: z.string()
    .min(8, 'CEP inválido')
    .refine(isValidCEP, 'Formato de CEP inválido'),
  birthdate: z.string().refine(
    (date) => {
      if (!date) return false; // Data é obrigatória
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) return false;
      // Verificar se é maior de 18 anos
      const today = new Date();
      const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
      return parsedDate <= eighteenYearsAgo;
    },
    { message: 'Você deve ser maior de 18 anos para se cadastrar' }
  ),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Senha e confirmação não conferem",
  path: ["password_confirmation"],
});

const businessSchema = z.object({
  type: z.literal("business"),
  name: z.string().min(3, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone_number: z.string()
    .min(10, "Telefone inválido")
    .refine(isValidPhone, 'Formato de telefone inválido'),
  password: z.string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Senha deve conter pelo menos uma letra minúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos um número'),
  password_confirmation: z.string().min(8, "Confirmação inválida"),
  document: z.string()
    .min(11, "CNPJ  inválido")
    .refine((val) => val.length === 0 || isValidCNPJ(val), 'CNPJ inválido'),
  zipCode: z.string()
    .min(8, 'CEP inválido')
    .refine(isValidCEP, 'Formato de CEP inválido'),
  company_name: z.string().min(1, "Razão social obrigatória"),
  business_area: z.string().min(1, "Ramo de atuação obrigatório"),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Senha e confirmação não conferem",
  path: ["password_confirmation"],
});

export const formatDocument = (value: string, type: 'individual' | 'business'): string => {
  return type === 'individual' ? formatCPF(value) : formatCNPJ(value);
};

export const registerFormSchema = z.discriminatedUnion("type", [
  individualSchema,
  businessSchema,
]);

export type RegisterFormData = z.infer<typeof registerFormSchema>;
