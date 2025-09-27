import { z } from 'zod';

export const emailSchema = z
  .string()
  .email('Email inválido')
  .min(1, 'Email é obrigatório');

export const passwordSchema = z
  .string()
  .min(8, 'Senha deve ter pelo menos 8 caracteres')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Senha deve conter ao menos uma letra minúscula, maiúscula e um número');

export const otpSchema = z
  .string()
  .length(6, 'OTP deve ter 6 dígitos')
  .regex(/^\d+$/, 'OTP deve conter apenas números');

export const recoveryCodeSchema = z
  .string()
  .length(6, 'Código de recuperação deve ter 6 dígitos')
  .regex(/^\d+$/, 'Código de recuperação deve conter apenas números');

export const phoneSchema = z
  .string()
  .length(11, 'Telefone deve ter 11 dígitos')
  .regex(/^\d+$/, 'Telefone deve conter apenas números');

export const zipCodeSchema = z
  .string()
  .length(8, 'CEP deve ter 8 dígitos')
  .regex(/^\d+$/, 'CEP deve conter apenas números');

export const passwordResetEmailSchema = z.object({
  email: emailSchema,
});

export const passwordResetPhoneSchema = z.object({
  phone: phoneSchema,
});

export const passwordResetConfirmSchema = z.object({
  code: recoveryCodeSchema,
  password: passwordSchema,
  confirmPassword: z.string().min(8, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
});

export const cpfSchema = z
  .string()
  .length(11, 'CPF deve ter 11 dígitos')
  .regex(/^\d+$/, 'CPF deve conter apenas números');

export const cnpjSchema = z
  .string()
  .length(14, 'CNPJ deve ter 14 dígitos')
  .regex(/^\d+$/, 'CNPJ deve conter apenas números');

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  otp: otpSchema.optional(),
});

export const registerSchema = z.object({
  type: z.enum(['individual', 'business']),
  name: z.string().min(3, 'Nome completo deve ter pelo menos 3 caracteres'),
  company_name: z.string().min(3, 'Nome da empresa deve ter pelo menos 3 caracteres').optional(),
  email: emailSchema,
  phone_number: phoneSchema,
  password: passwordSchema,
  password_confirmation: z.string().min(8, 'Confirmação de senha é obrigatória'),
  document: z.string().min(11, 'Documento inválido').max(14, 'Documento inválido'),
  zipCode: zipCodeSchema,
  birthdate: z.string().optional(),
  business_area: z.string().optional(),
}).refine((data) => data.password === data.password_confirmation, {
  message: 'Senhas não coincidem',
  path: ['password_confirmation'],
}).refine(
  (data) => {
    if (data.type === 'individual') {
      return data.document.length === 11;
    }
    return true;
  },
  {
    message: 'CPF deve ter 11 dígitos',
    path: ['document'],
  }
).refine(
  (data) => {
    if (data.type === 'business') {
      return data.document.length === 14;
    }
    return true;
  },
  {
    message: 'CNPJ deve ter 14 dígitos',
    path: ['document'],
  }
).refine(
  (data) => {
    if (data.type === 'individual') {
      return !!data.birthdate;
    }
    return true;
  },
  {
    message: 'Data de nascimento é obrigatória para pessoa física',
    path: ['birthdate'],
  }
).refine(
  (data) => {
    if (data.type === 'business') {
      return !!data.company_name;
    }
    return true;
  },
  {
    message: 'Nome da empresa é obrigatório para pessoa jurídica',
    path: ['company_name'],
  }
).refine(
  (data) => {
    if (data.type === 'business') {
      return !!data.business_area;
    }
    return true;
  },
  {
    message: 'Área de atuação é obrigatória para pessoa jurídica',
    path: ['business_area'],
  }
);

export const changeEmailSchema = z.object({
  newEmail: emailSchema,
  currentPassword: passwordSchema,
  otp: otpSchema,
});

export const changePasswordSchema = z.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
  confirmPassword: passwordSchema,
  otp: otpSchema,
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
});

export const resetOtpSchema = z.object({
  currentOtp: otpSchema,
  currentPassword: passwordSchema,
});

export const appCreationSchema = z.object({
  name: z.string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Nome deve conter apenas letras, números, _ e -'),
  webhookUrl: z.string().url('URL do webhook inválida'),
  webhookEvents: z.array(z.string()).min(1, 'Selecione pelo menos um evento'),
  tokenPermissions: z.array(z.string()).min(1, 'Selecione pelo menos uma permissão'),
});