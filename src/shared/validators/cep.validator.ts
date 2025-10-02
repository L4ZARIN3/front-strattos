export const isValidCEP = (cep: string) => {
  const cleanCEP = cep.replace(/\D/g, '');
  return cleanCEP.length === 8;
};