import { useCallback, useMemo } from 'react';
import { FieldErrors, FieldValues } from 'react-hook-form';

export interface ValidationRule<T = any> {
  required?: boolean | string;
  minLength?: number | { value: number; message: string };
  maxLength?: number | { value: number; message: string };
  pattern?: RegExp | { value: RegExp; message: string };
  validate?: (value: T) => boolean | string;
  custom?: (value: T, formValues?: any) => boolean | string;
}

export interface UseFormValidationOptions {
  showErrorsOnSubmit?: boolean;
  showErrorsOnBlur?: boolean;
  showErrorsOnChange?: boolean;
}

export interface UseFormValidationReturn {
  getFieldError: (fieldName: string, errors: FieldErrors) => string | undefined;
  hasErrors: (errors: FieldErrors) => boolean;
  getErrorCount: (errors: FieldErrors) => number;
  formatErrorMessage: (error: any) => string;
  validateField: <T>(value: T, rules: ValidationRule<T>) => string | undefined;
}

/**
 * Hook customizado para validação de formulários
 * Fornece utilitários para trabalhar com erros e validações
 */
export const useFormValidation = (
  options: UseFormValidationOptions = {}
): UseFormValidationReturn => {
  const {
    showErrorsOnSubmit = true,
    showErrorsOnBlur = true,
    showErrorsOnChange = false,
  } = options;

  // Obtém erro de um campo específico
  const getFieldError = useCallback((
    fieldName: string, 
    errors: FieldErrors
  ): string | undefined => {
    const error = errors[fieldName];
    if (!error) return undefined;
    
    return error.message as string;
  }, []);

  // Verifica se há erros no formulário
  const hasErrors = useCallback((errors: FieldErrors): boolean => {
    return Object.keys(errors).length > 0;
  }, []);

  // Conta o número de erros
  const getErrorCount = useCallback((errors: FieldErrors): number => {
    return Object.keys(errors).length;
  }, []);

  // Formata mensagem de erro
  const formatErrorMessage = useCallback((error: any): string => {
    if (typeof error === 'string') return error;
    if (error?.message) return error.message;
    if (error?.type === 'required') return 'Este campo é obrigatório';
    if (error?.type === 'minLength') return `Mínimo de ${error.value} caracteres`;
    if (error?.type === 'maxLength') return `Máximo de ${error.value} caracteres`;
    if (error?.type === 'pattern') return 'Formato inválido';
    return 'Erro de validação';
  }, []);

  // Valida um campo específico
  const validateField = useCallback(<T>(
    value: T, 
    rules: ValidationRule<T>
  ): string | undefined => {
    // Required validation
    if (rules.required) {
      const isEmpty = value === null || value === undefined || value === '';
      if (isEmpty) {
        return typeof rules.required === 'string' 
          ? rules.required 
          : 'Este campo é obrigatório';
      }
    }

    // String validations
    if (typeof value === 'string') {
      // Min length
      if (rules.minLength) {
        const minLength = typeof rules.minLength === 'number' 
          ? rules.minLength 
          : rules.minLength.value;
        const message = typeof rules.minLength === 'object' 
          ? rules.minLength.message 
          : `Mínimo de ${minLength} caracteres`;
        
        if (value.length < minLength) {
          return message;
        }
      }

      // Max length
      if (rules.maxLength) {
        const maxLength = typeof rules.maxLength === 'number' 
          ? rules.maxLength 
          : rules.maxLength.value;
        const message = typeof rules.maxLength === 'object' 
          ? rules.maxLength.message 
          : `Máximo de ${maxLength} caracteres`;
        
        if (value.length > maxLength) {
          return message;
        }
      }

      // Pattern validation
      if (rules.pattern) {
        const pattern = typeof rules.pattern === 'object' && 'value' in rules.pattern
          ? rules.pattern.value
          : rules.pattern as RegExp;
        const message = typeof rules.pattern === 'object' && 'message' in rules.pattern
          ? rules.pattern.message
          : 'Formato inválido';
        
        if (!pattern.test(value)) {
          return message;
        }
      }
    }

    // Custom validation function
    if (rules.validate) {
      const result = rules.validate(value);
      if (typeof result === 'string') return result;
      if (result === false) return 'Valor inválido';
    }

    // Custom validation with form values
    if (rules.custom) {
      const result = rules.custom(value);
      if (typeof result === 'string') return result;
      if (result === false) return 'Valor inválido';
    }

    return undefined;
  }, []);

  return useMemo(() => ({
    getFieldError,
    hasErrors,
    getErrorCount,
    formatErrorMessage,
    validateField,
  }), [
    getFieldError,
    hasErrors,
    getErrorCount,
    formatErrorMessage,
    validateField,
  ]);
};