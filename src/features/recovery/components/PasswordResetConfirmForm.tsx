import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, CheckCircle2, AlertCircle } from 'lucide-react';

import { BaseForm } from '../../../components/forms';
import Button from '../../../shared/components/Button';
import Input from '../../../shared/components/Input';
import { AlertMessage } from '../../../components/feedback';
import { accountRecoveryService } from '../../../shared/services';
import { passwordSchema } from '../../../shared/validators';

const passwordResetConfirmSchema = z.object({
  password: passwordSchema,
  confirmPassword: z.string().min(8, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
});

type PasswordFormData = z.infer<typeof passwordResetConfirmSchema>;

enum PasswordResetConfirmStep {
  PASSWORD_FORM = 'PASSWORD_FORM',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

interface SuccessScreenProps {
  onGoToLogin: () => void;
}

/**
 * Tela de sucesso após redefinição da senha
 */
const SuccessScreen = React.memo<SuccessScreenProps>(({ onGoToLogin }) => (
  <div className="text-center space-y-6">
    <div className="flex justify-center">
      <div className="bg-green-100 p-4 rounded-full">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
      </div>
    </div>
    
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Senha redefinida!</h3>
      <p className="text-sm text-slate-600">
        Sua senha foi redefinida com sucesso! Agora você pode fazer login com sua nova senha.
      </p>
    </div>

    <Button
      onClick={onGoToLogin}
      className="w-full"
    >
      Ir para a página de login
    </Button>
  </div>
));

SuccessScreen.displayName = 'SuccessScreen';

interface ErrorScreenProps {
  error: string;
  onRequestNewLink: () => void;
}

/**
 * Tela de erro quando o link é inválido ou expirado
 */
const ErrorScreen = React.memo<ErrorScreenProps>(({ error, onRequestNewLink }) => (
  <div className="text-center space-y-6">
    <div className="flex justify-center">
      <div className="bg-red-100 p-4 rounded-full">
        <AlertCircle className="h-12 w-12 text-red-600" />
      </div>
    </div>
    
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Erro na Redefinição</h3>
      <AlertMessage type="error" message={error || 'Link de recuperação inválido ou expirado.'} />
    </div>

    <Button
      onClick={onRequestNewLink}
      className="w-full"
    >
      Solicitar novo link
    </Button>
  </div>
));

ErrorScreen.displayName = 'ErrorScreen';

/**
 * Formulário para confirmar redefinição de senha via link
 */
export const PasswordResetConfirmForm: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const { uuid, code } = useParams<{ uuid: string, code: string }>();
  const [currentStep, setCurrentStep] = useState<PasswordResetConfirmStep>(PasswordResetConfirmStep.PASSWORD_FORM);
  const [error, setError] = useState<string>('');

  const form = useForm<PasswordFormData>({
    resolver: zodResolver(passwordResetConfirmSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const verifyHashValidity = useCallback(async () => {
    if (!uuid || !code) {
      setError('Link de recuperação inválido. Verifique o link ou solicite um novo.');
      setCurrentStep(PasswordResetConfirmStep.ERROR);
      return;
    }
    
    try {
      await accountRecoveryService.verifyHash(uuid);
      // Hash válida, continua no formulário de senha
    } catch (err: any) {
      const errorResponse = err.response?.data;
      let errorMessage = 'Link de recuperação inválido ou expirado.';
      
      if (errorResponse?.flag === 'HASH_EXPIRED') {
        errorMessage = 'O link de recuperação expirou. Por favor, solicite um novo.';
      } else if (errorResponse?.flag === 'HASH_NOT_FOUND') {
        errorMessage = 'Link de recuperação inválido. Verifique o link ou solicite um novo.';
      } else if (errorResponse?.message) {
        errorMessage = errorResponse.message;
      }
      
      setError(errorMessage);
      setCurrentStep(PasswordResetConfirmStep.ERROR);
    }
  }, [uuid, code]);

  useEffect(() => {
    verifyHashValidity();
  }, [verifyHashValidity]);

  const handleFormSubmit = useCallback(async (data: PasswordFormData) => {
    if (!uuid || !code) {
      throw new Error('Link de recuperação inválido. Verifique o link ou solicite um novo.');
    }

    await accountRecoveryService.confirmPhoneRecoveryCode(code, data.password, uuid);
    setCurrentStep(PasswordResetConfirmStep.SUCCESS);
  }, [uuid, code]);

  const handleGoToLogin = useCallback(() => {
    navigate('/login');
  }, [navigate]);

  const handleRequestNewLink = useCallback(() => {
    navigate('/password-reset');
  }, [navigate]);

  if (currentStep === PasswordResetConfirmStep.SUCCESS) {
    return <SuccessScreen onGoToLogin={handleGoToLogin} />;
  }

  if (currentStep === PasswordResetConfirmStep.ERROR) {
    return <ErrorScreen error={error} onRequestNewLink={handleRequestNewLink} />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <Lock className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Redefinir Senha</h2>
          <p className="text-sm text-slate-600 mt-2">
            Digite sua nova senha
          </p>
        </div>
      </div>

      <BaseForm
        form={form}
        onSubmit={handleFormSubmit}
        submitButtonText="Redefinir Senha"
        errorMessage="Ocorreu um erro ao redefinir sua senha. Tente novamente."
      >
        <Input
          {...form.register('password')}
          type="password"
          label="Nova Senha"
          placeholder="Digite sua nova senha"
          error={form.formState.errors.password?.message}
          icon={<Lock className="h-5 w-5" />}
        />

        <Input
          {...form.register('confirmPassword')}
          type="password"
          label="Confirmar Senha"
          placeholder="Confirme sua nova senha"
          error={form.formState.errors.confirmPassword?.message}
          icon={<Lock className="h-5 w-5" />}
        />
      </BaseForm>
    </div>
  );
});

PasswordResetConfirmForm.displayName = 'PasswordResetConfirmForm';