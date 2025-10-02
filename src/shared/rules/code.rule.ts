import { z } from 'zod';

export const codeRule = z
  .string()
  .length(6, 'Código de recuperação deve ter 6 dígitos')
  .regex(/^[A-Z0-9]+$/, 'Código de recuperação deve conter apenas letras maiúsculas e números');