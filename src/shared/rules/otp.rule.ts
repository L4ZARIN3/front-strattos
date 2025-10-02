import { z } from 'zod';


export const otpRule = z
  .string()
  .length(6, 'OTP deve ter 6 dígitos')
  .regex(/^\d+$/, 'OTP deve conter apenas números');