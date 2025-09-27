import { z } from 'zod';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, ArrowLeft } from 'lucide-react';
import { useRouter } from '@tanstack/react-router';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { useState, useCallback } from 'react';
import { BaseForm } from '../../../components/forms/BaseForm';
import { useEmailCooldown } from '../hooks/email.cooldown.hook';
import { changeEmailConfirmation } from '../services/register.service';
import { safeApiCall } from '../../../shared/services/safeApiCall';
import { useRegisterStore } from '../store/register.store';


const emailValidator = z
  .string()
  .email('Email inválido')
  .min(1, 'Email é obrigatório');

const emailChangeSchema = z.object({
  email: emailValidator,
});


export interface EmailChangeType {
  email: string;
}

export default function ChangeEmailPage() {
  const router = useRouter();
  const cooldown = useEmailCooldown();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    setEmailAutoSendAllowed,
  } = useRegisterStore();


  const EmailChangeForm = useForm<EmailChangeType>({
    resolver: zodResolver(emailChangeSchema),
    defaultValues: {
      email: '',
    },
  });

  const { formState: { errors }, control } = EmailChangeForm;

  const onSubmit = useCallback(async (data: EmailChangeType) => {

    try {
      setIsLoading(true);
      const { success, response, error, httpCode } = await safeApiCall(() => changeEmailConfirmation(data.email));

      if (success) {
        setEmailAutoSendAllowed(true);
        router.navigate({ to: '/register/email-confirmation' });
        return;
      }

      if (error && httpCode === 422) {
        setError(response?.errors?.email.join('\n'));
        return;
      }

      if (error) {
        setError('Erro, aguarde e tente novamente.');
      }

    } catch (error) {
      setError('Erro interno, aguarde e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [router, setEmailAutoSendAllowed]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="flex justify-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-bold text-slate-900">Mudar email</h2>
            <p className="mt-2 text-sm text-slate-600">
              Altere o email associado ao seu cadastro para receber um novo código de confirmação.
            </p>
          </div>

          <BaseForm
            form={EmailChangeForm}
            onSubmit={onSubmit}
            error={error}
            showSubmitButton={false}
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Novo E-mail</label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="email"
                    placeholder="seunovoemail@exemplo.com"
                  />
                )}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">

              <Button type="button" variant="secondary" onClick={() => router.navigate({ to: '/register/email-confirmation' })}>
                <ArrowLeft className="h-4 w-4 mr-2" /> Voltar
              </Button>

              <Button type="submit" disabled={isLoading || cooldown > 0}>
                {isLoading ? '...' : cooldown > 0 ? `Aguardar ${cooldown}s` : 'Próximo'}
              </Button>

            </div>

          </BaseForm>
        </div>
      </div>
    </div>
  );
}