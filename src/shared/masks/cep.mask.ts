export default function maskCEP(value: string): string {
  const digits = value.replace(/\D/g, '');
  return digits
    .replace(/(\d{5})(\d{1,3})/, '$1-$2')
    .replace(/(-\d{3})\d+?$/, '$1');
};