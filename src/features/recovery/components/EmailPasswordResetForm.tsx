import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

import { BaseForm } from '../../../components/forms';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { accountRecoveryService } from '../../../shared/services';
import { passwordResetEmailSchema } from '../../../shared/validators';

type EmailFormData = z.infer<typeof passwordResetEmailSchema>;

interface SuccessScreenProps {
  onGoToLogin: () => void;
}

/**
 * Tela de sucesso após envio do email de recuperação
 */
const SuccessScreen = React.memo<SuccessScreenProps>(({ onGoToLogin }) => (
  <div className="text-center space-y-6">
    <div className="flex justify-center">
      <div className="bg-green-100 p-4 rounded-full">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
      </div>
    </div>
    
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Email enviado!</h3>
      <p className="text-sm text-slate-600">
        Se uma conta estiver associada a este email, enviaremos instruções para redefinir a senha.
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
));

SuccessScreen.displayName = 'SuccessScreen';

/**
 * Formulário para solicitar recuperação de senha por email
 */
export const EmailPasswordResetForm: React.FC = React.memo(() => {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<EmailFormData>({
    resolver: zodResolver(passwordResetEmailSchema),
    defaultValues: {
      email: '',
    },
  });

  const handleFormSubmit = useCallback(async (data: EmailFormData) => {
    await accountRecoveryService.sendPasswordResetEmail(data.email);
    setShowSuccess(true);
  }, []);

  const handleBack = useCallback(() => {
    navigate('/password-reset');
  }, [navigate]);

  const handleGoToLogin = useCallback(() => {
    navigate('/login');
  }, [navigate]);

  if (showSuccess) {
    return <SuccessScreen onGoToLogin={handleGoToLogin} />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recuperação por Email</h2>
          <p className="text-sm text-slate-600 mt-2">
            Digite seu email para receber um código de recuperação
          </p>
        </div>
      </div>

      <BaseForm
        form={form}
        onSubmit={handleFormSubmit}
        submitButtonText="Enviar código de recuperação"
        errorMessage="Erro ao enviar email de recuperação"
      >
        <Input
          {...form.register('email')}
          type="email"
          label="Email"
          placeholder="Digite seu email"
          error={form.formState.errors.email?.message}
          icon={<Mail className="h-5 w-5" />}
        />

        <Button
          type="button"
          variant="outline"
          onClick={handleBack}
          className="w-full mt-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar para métodos de recuperação
        </Button>
      </BaseForm>
    </div>
  );
});

EmailPasswordResetForm.displayName = 'EmailPasswordResetForm';