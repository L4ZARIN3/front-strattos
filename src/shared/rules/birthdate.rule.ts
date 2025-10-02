import { z } from 'zod';

export const birthDateRule = z.string().refine(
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
);