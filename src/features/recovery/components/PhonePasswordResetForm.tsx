import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, ArrowLeft, CheckCircle2 } from 'lucide-react';

import Button from '../../../shared/components/Button';
import Input from '../../../shared/components/Input';
import { AlertMessage } from '../../../components/feedback';
import { accountRecoveryService, interceptApiError, ApiError } from '../../../shared/services';
import { passwordResetPhoneSchema } from '../../../shared/validators';

type PhoneFormData = z.infer<typeof passwordResetPhoneSchema>;

interface SuccessScreenProps {
  onGoToLogin: () => void;
}

const SuccessScreen = ({ onGoToLogin }: SuccessScreenProps) => (
  <div className="text-center space-y-6">
    <div className="flex justify-center">
      <div className="bg-green-100 p-4 rounded-full">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
      </div>
    </div>
    
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">SMS enviado!</h3>
      <p className="text-sm text-slate-600">
        Se uma conta estiver associada a este telefone, enviaremos instruções para redefinir a senha.
      </p>
    </div>

    <Button
      onClick={onGoToLogin}
      className="w-full"
    >
      <ArrowLeft className="h-4 w-4 mr-2" />
      Voltar para login
    </Button>
  </div>
);

const formatPhoneNumber = (value: string) => {
  if (!value) return '';

  const numbers = value.replace(/\D/g, '');

  if (numbers.length <= 2) {
    return `(${numbers}`;
  } else if (numbers.length <= 7) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  } else {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  }
};

const unformatPhoneNumber = (value: string) => {
  return value.replace(/\D/g, '');
};

export const PhonePasswordResetForm: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<PhoneFormData>({
    resolver: zodResolver(passwordResetPhoneSchema),
    defaultValues: {
      phone: '',
    },
    shouldUnregister: false,
  });

  const handleSubmit = async (data: PhoneFormData) => {
    setIsLoading(true);
    setError('');
    
    try {
      await accountRecoveryService.sendPhoneRecovery(unformatPhoneNumber(data.phone));
      setShowSuccess(true);
    } catch (err: any) {
      // Intercepta o erro para tratamento adequado
      interceptApiError(err);
      
      // Verifica se é um erro de conexão
      if (err instanceof ApiError && err.connectionErrorType) {
        // Se for erro de conexão, mostra o erro
        setError(err?.message || 'Erro ao enviar SMS de recuperação');
      } else {
        // Se for erro de negócio (como telefone não encontrado), mostra tela de sucesso
        // para não revelar se o telefone existe no sistema
        setShowSuccess(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/password-reset');
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  if (showSuccess) {
    return <SuccessScreen onGoToLogin={handleGoToLogin} />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <Phone className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recuperação por Telefone</h2>
          <p className="text-sm text-slate-600 mt-2">
            Digite seu telefone para receber um código de recuperação
          </p>
        </div>
      </div>

      {error && <AlertMessage type="error" message={error} />}

      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Controller
          name="phone"
          control={form.control}
          render={({ field, fieldState }) => (
            <Input
              label="Telefone"
              type="tel"
              placeholder="(XX) XXXXX-XXXX"
              error={fieldState.error?.message}
              icon={<Phone className="h-5 w-5" />}
              value={formatPhoneNumber(field.value)}
              onChange={(e) => {
                const formattedValue = formatPhoneNumber(e.target.value);
                field.onChange(unformatPhoneNumber(formattedValue));
              }}
              onBlur={() => {
                // Garante que o valor no formulário seja apenas números
                field.onChange(unformatPhoneNumber(field.value));
              }}
            />
          )}
        />

        <div className="space-y-4">
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
          >
            Enviar código de recuperação
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            className="w-full"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para métodos de recuperação
          </Button>
        </div>
      </form>
    </div>
  );
};