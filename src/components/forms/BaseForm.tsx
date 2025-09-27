import { ReactNode, memo } from 'react';
import { UseFormReturn, FieldValues, SubmitHandler } from 'react-hook-form';
import { AlertMessage } from '../feedback';
import Button from '../../shared/components/Button';

export interface BaseFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
  isLoading?: boolean;
  error?: string | null;
  success?: string | null;
  children: ReactNode;
  submitButtonText?: string;
  submitButtonClassName?: string;
  submitButtonDisabled?: boolean;
  className?: string;
  showSubmitButton?: boolean;
}

/**
 * Componente base para formulários que encapsula lógica comum
 * Segue princípios de Clean Code e reutilização
 */
function BaseFormComponent<T extends FieldValues>({
  form,
  onSubmit,
  isLoading = false,
  error,
  success,
  children,
  submitButtonText = 'Enviar',
  submitButtonClassName = 'w-full',
  submitButtonDisabled = false,
  className = 'space-y-4',
  showSubmitButton = true,
}: BaseFormProps<T>) {
  const { handleSubmit } = form;

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className={className}
      noValidate
    >
      {children}
      
      {error && (
        <AlertMessage 
          type="error" 
          message={error} 
        />
      )}
      
      {success && (
        <AlertMessage 
          type="success" 
          message={success} 
        />
      )}
      
      {showSubmitButton && (
        <Button
          type="submit"
          className={submitButtonClassName}
          isLoading={isLoading}
          disabled={submitButtonDisabled || isLoading}
        >
          {submitButtonText}
        </Button>
      )}
    </form>
  );
}

BaseFormComponent.displayName = 'BaseForm';

export const BaseForm = memo(BaseFormComponent) as typeof BaseFormComponent;