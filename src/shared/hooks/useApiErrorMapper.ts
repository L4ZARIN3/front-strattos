import { useCallback } from 'react';
import { FieldValues, UseFormSetError } from 'react-hook-form';

/**
 * Interface para as opções do hook useApiErrorMapper
 */
interface UseApiErrorMapperOptions<T extends FieldValues> {
  /**
   * Mapeamento de campos da API para campos do formulário
   */
  fieldMapping: Record<string, keyof T>;
  
  /**
   * Função para definir erros no formulário
   */
  setError: UseFormSetError<T>;
  
  /**
   * Função opcional para focar no primeiro campo com erro
   */
  setFocus?: (name: keyof T) => void;
}

/**
 * Interface para o retorno do hook useApiErrorMapper
 */
interface UseApiErrorMapperReturn<T extends FieldValues> {
  /**
   * Mapeia erros da API para campos do formulário
   */
  mapApiErrorsToForm: (errors: Record<string, string | string[]>) => keyof T | null;
}

/**
 * Hook para mapear erros da API para campos do formulário
 * 
 * Este hook facilita o mapeamento de erros retornados pela API para os campos
 * correspondentes no formulário, permitindo uma melhor experiência do usuário
 * ao exibir mensagens de erro específicas para cada campo.
 * 
 * @example
 * ```tsx
 * const { mapApiErrorsToForm } = useApiErrorMapper({
 *   fieldMapping: {
 *     email: 'email',
 *     phone: 'phoneNumber',
 *   },
 *   setError,
 *   setFocus,
 * });
 * 
 * try {
 *   // Código que faz chamada à API
 * } catch (err) {
 *   if (err?.status === 422 && err?.errors) {
 *     const firstErrorField = mapApiErrorsToForm(err.errors);
 *     // Primeiro campo com erro retornado para possível foco
 *   }
 * }
 * ```
 */
export function useApiErrorMapper<T extends FieldValues>({
  fieldMapping,
  setError,
  setFocus,
}: UseApiErrorMapperOptions<T>): UseApiErrorMapperReturn<T> {
  
  /**
   * Mapeia erros da API para campos do formulário
   * @param errors - Objeto com erros retornados pela API
   * @returns O primeiro campo com erro ou null se não houver erros
   */
  const mapApiErrorsToForm = useCallback((
    errors: Record<string, string | string[]>
  ): keyof T | null => {
    let firstErrorField: keyof T | null = null;
    
    Object.entries(errors).forEach(([apiField, messages]) => {
      // Obter a mensagem (pode ser array ou string)
      const errorMessage = Array.isArray(messages) ? messages[0] : String(messages);
      
      // Mapear o nome do campo da API para o nome do campo no formulário
      const formField = fieldMapping[apiField];
      
      if (formField) {
        // Definir erro no campo do formulário
        setError(formField, {
          type: 'server',
          message: errorMessage,
        });
        
        // Guardar o primeiro campo com erro para possível foco
        if (!firstErrorField) {
          firstErrorField = formField;
        }
      } else {
        console.warn(`Campo não mapeado: ${apiField}`);
      }
    });
    
    // Focar no primeiro campo com erro, se a função setFocus for fornecida
    if (firstErrorField && setFocus) {
      setFocus(firstErrorField);
    }
    
    return firstErrorField;
  }, [fieldMapping, setError, setFocus]);
  
  return { mapApiErrorsToForm };
}

export default useApiErrorMapper;