import { z } from 'zod';
import { Lock, } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useParams } from '@tanstack/react-router';
import Input from '../../../shared/components/Input';
import { BaseForm } from '../../../components/forms';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect, useCallback } from 'react';
import ErrorRecoveryLinkScreen from '../components/error-recovery-link.page';
import SuccessChangePasswordScreen from '../components/success-change-password.page';
import { recoveryAccountConfirmPageRoute } from '../routes/recovery.account.routes';
import { useVerifySessionIsValidMutation, useConfirmRecoveryCodeMutation } from '../mutators/recovery.mutation';
import { passwordRule } from '../../../shared/rules/password.rule';
import { ConfirmRecoveryCodeRequestType } from '../types/recovery.type';
import PageContainer from '../../../shared/components/PageContainer';
import Card from '../../../shared/components/Card';

const passwordResetConfirmSchema = z.object({
  password: passwordRule,
  password_confirmation: z.string().min(8, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.password_confirmation, {
  message: 'Senhas não coincidem',
  path: ['password_confirmation'],
});

type PasswordFormData = z.infer<typeof passwordResetConfirmSchema>;

export default function PasswordResetConfirmPage() {
  const { session, code } = useParams({
    from: recoveryAccountConfirmPageRoute.id,
  });

  const [status, setStatus] = useState<'loading' | 'form' | 'success' | 'error'>('loading');

  const form = useForm<PasswordFormData>({
    resolver: zodResolver(passwordResetConfirmSchema),
    defaultValues: {
      password: '',
      password_confirmation: '',
    },
  });

  const { mutate: verifySessionIsValid } = useVerifySessionIsValidMutation({
    onMutate: async () => {
      setStatus('loading');
      await new Promise(resolve => setTimeout(resolve, 4000));
    },
    onSuccess: () => setStatus('form'),
    onError: () => setStatus('error'),
  });

  useEffect(() => {
    if (!session || !code) {
      setStatus('error');
      return;
    }

    verifySessionIsValid({ session });
  }, [session, code, verifySessionIsValid]);

  const confirmRecoveryCodeMutation = useConfirmRecoveryCodeMutation();

  const handleFormSubmit = useCallback((data: PasswordFormData) => {

    confirmRecoveryCodeMutation.mutate({
      session,
      code,
      password: data.password,
      password_confirmation: data.password_confirmation,
    } as ConfirmRecoveryCodeRequestType, {
      onSuccess: () => {
        setStatus('success')
      },
      onError: () => {
        setStatus('error')
      },
    });

  },
    [session, code, confirmRecoveryCodeMutation]
  );

  if (status === 'error') {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
          <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
            <ErrorRecoveryLinkScreen />
          </Card>
        </div>
      </PageContainer >
    );
  }

  if (status === 'success') {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
          <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
            <SuccessChangePasswordScreen />
          </Card>
        </div>
      </PageContainer >
    );
  }

  if (status === 'loading') {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
          <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-blue-100 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-t-4 border-blue-600 animate-spin"></div>
                  <div className="h-10 w-10 rounded-full bg-blue-600 animate-pulse"></div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-slate-900 font-medium">Verificando link de recuperação...</p>
                <p className="text-sm text-slate-500 mt-1">Aguarde um momento</p>
              </div>
            </div>
          </Card>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
        <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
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
                {...form.register('password_confirmation')}
                type="password"
                label="Confirmar Senha"
                placeholder="Confirme sua nova senha"
                error={form.formState.errors.password_confirmation?.message}
                icon={<Lock className="h-5 w-5" />}
              />
            </BaseForm>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}