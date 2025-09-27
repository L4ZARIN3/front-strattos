import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Phone, ArrowLeft } from 'lucide-react';
import { useRouter } from '@tanstack/react-router';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { useState, useCallback } from 'react';
import { BaseForm } from '../../../components/forms/BaseForm';
import { useEmailCooldown } from '../hooks/email.cooldown.hook';
import { changePhoneConfirmation } from '../services/register.service';
import { safeApiCall } from '../../../shared/services/safeApiCall';
import { useRegisterStore } from '../store/register.store';
import { isValidPhone } from '../validators/phone.validator';
import { formatPhone } from '../masks/phone.mask';

const phoneValidator = z
  .string()
  .min(10, "Telefone inválido")
  .refine(isValidPhone, 'Formato de telefone inválido');

const phoneChangeSchema = z.object({
  phone_number: phoneValidator,
});

export interface PhoneChangeType {
  phone_number: string;
}

export default function ChangePhonePage() {
  const router = useRouter();
  const cooldown = useEmailCooldown();
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { setPhoneAutoSendAllowed } = useRegisterStore();

  const PhoneChangeForm = useForm<PhoneChangeType>({
    resolver: zodResolver(phoneChangeSchema),
    defaultValues: {
      phone_number: '',
    },
  });

  const { register, formState: { errors } } = PhoneChangeForm;

  const onSubmit = useCallback(async (data: PhoneChangeType) => {
    try {
      setIsLoading(true);
      const { success, response, error: apiError, httpCode } =
        await safeApiCall(() => changePhoneConfirmation(data.phone_number));

      if (success) {
        setPhoneAutoSendAllowed(true);
        // router.navigate({ to: '/register/phone-confirmation' });
        return;
      }

      if (apiError && httpCode === 422) {
        setFormError(response?.errors?.phone_number.join('\n'));
        return;
      }

      if (apiError) {
        setFormError('Erro, aguarde e tente novamente.');
      }

    } catch {
      setFormError('Erro interno, aguarde e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [setPhoneAutoSendAllowed]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="flex justify-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-bold text-slate-900">
              Mudar telefone
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Altere o número de telefone associado ao seu cadastro para receber um novo código de confirmação.
            </p>
          </div>

          <BaseForm
            form={PhoneChangeForm}
            onSubmit={onSubmit}
            error={formError}
            showSubmitButton={false}
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Novo telefone
              </label>
              <Input
                type="tel"
                placeholder="(XX) XXXXX-XXXX"
                {...register('phone_number', {
                  onChange: (e) => {
                    e.target.value = formatPhone(e.target.value);
                  },
                })}
              />
              {errors.phone_number && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.phone_number.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.navigate({ to: '/register/phone-confirmation' })}
              >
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
