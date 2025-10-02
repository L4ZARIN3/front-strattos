import { z } from 'zod';
import { isValidCEP } from '../validators/cep.validator';

export const zipCodeRule = z
  .string()
  .length(8, 'CEP deve ter 8 dígitos')
  .regex(/^\d+$/, 'CEP deve conter apenas números')
  .refine(isValidCEP, 'Formato de CEP inválido');