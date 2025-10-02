import { z } from 'zod';


export const emailRule = z
  .string()
  .email('Email inválido')
  .min(5, 'Email é obrigatório');