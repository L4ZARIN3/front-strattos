import { z } from 'zod';
import { isValidCNPJ } from '../validators/cnpj.validator';

export const cnpjRule = z.string()
    .min(11, "CNPJ  inválido")
    .refine((val) => val.length === 0 || isValidCNPJ(val), 'CNPJ inválido');