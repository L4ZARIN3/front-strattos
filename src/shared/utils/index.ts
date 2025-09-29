import { clsx, type ClassValue } from 'clsx';
import { UseFormSetError, FieldValues, Path } from "react-hook-form";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDocument(document: string, type: 'CPF' | 'CNPJ'): string {
  if (type === 'CPF') {
    return document.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
  return document.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

export function generateKey(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function validateSafeName(name: string): boolean {
  const safeNameRegex = /^[a-zA-Z0-9_-]+$/;
  return safeNameRegex.test(name);
}

export function maskDocument(document: string, type: 'CPF' | 'CNPJ'): string {
  if (type === 'CPF') {
    return document.replace(/(\d{3})\d{3}(\d{3})(\d{2})/, '$1.***.$2-$3');
  }
  return document.replace(/(\d{2})\d{3}(\d{3})(\d{4})(\d{2})/, '$1.***.$2/****-$3');
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function handleFormErrors<T extends FieldValues>(
  errors: Record<string, string[]>,
  setError: UseFormSetError<T>
) {
  Object.entries(errors).forEach(([field, messages]) => {
    setError(field as Path<T>, {
      type: "server",
      message: messages.join("\n"),
    });
  });
}