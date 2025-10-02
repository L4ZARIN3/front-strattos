import { z } from 'zod';
import { isValidCPF } from '../validators/cpf.validator';

export const cpfRule= z
  .string()
  .refine((val) => {
    const cleanCPF = val.replace(/\D/g, '');
    return cleanCPF.length === 0 || cleanCPF.length === 11;
  }, 'CPF deve ter 11 dígitos')
  .refine((val) => {
    const cleanCPF = val.replace(/\D/g, '');
    return cleanCPF.length === 0 || /^\d+$/.test(cleanCPF);
  }, 'CPF deve conter apenas números')
  .refine((val) => {
    const cleanCPF = val.replace(/\D/g, '');
    return cleanCPF.length === 0 || isValidCPF(cleanCPF);
  }, 'CPF inválido');