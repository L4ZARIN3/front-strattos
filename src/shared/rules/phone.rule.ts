import { z } from 'zod';
import { isValidPhone } from '../validators/phone.validator';

export const phoneRule = z
  .string()
  .refine(isValidPhone, 'Telefone inválido');