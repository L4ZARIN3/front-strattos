import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Phone, ArrowLeft } from 'lucide-react';
import { useRouter } from '@tanstack/react-router';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { useState, useCallback } from 'react';
import { BaseForm } from '../../../components/forms/BaseForm';
import { useRegisterStore } from '../store/register.store';
import { isValidPhone } from '../../../shared/validators/phone.validator';
import { ApiGenericResponse422 } from '../../../shared/types/api.types';
import { ApiError } from '../../../shared/services/api';
import { usePhoneCooldown } from '../hooks/phone.cooldown.hook';
import { PhoneChangeRequestType } from '../types/phone.confirmation.type';
import { useChangePhoneConfirmationMutation } from '../mutators/register.mutation';
import maskPhone from '../../../shared/masks/phone.mask';

const phoneValidator = z
  .string()
  .min(10, "Telefone inválido")
  .refine(isValidPhone, 'Formato de telefone inválido');

const phoneChangeSchema = z.object({
  phone_number: phoneValidator,
});

export default function ChangePhonePage() {
  const router = useRouter();
  const cooldown = usePhoneCooldown();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const { setPhoneAutoSendAllowed } = useRegisterStore();

  const PhoneChangeForm = useForm<PhoneChangeRequestType>({
    resolver: zodResolver(phoneChangeSchema),
    defaultValues: {
      phone_number: '',
    },
  });

  const { register, formState: { errors } } = PhoneChangeForm;
  const phoneChangeMutation = useChangePhoneConfirmationMutation();


  const prepareFormData = (data: PhoneChangeRequestType): PhoneChangeRequestType => ({
    ...data,
    phone_number: '+55' + data.phone_number.replace(/\D/g, ""),
  });


  const onSubmit = useCallback(async (data: PhoneChangeRequestType) => {
    const formData = prepareFormData(data);
    setIsLoading(true);

    if (cooldown > 0) {
      setError('Aguarde antes de enviar outro código.');
      return;
    }

    phoneChangeMutation.mutate(formData, {
      onSuccess: () => {
          setPhoneAutoSendAllowed(true);
          router.navigate({ to: '/register/phone-confirmation' });
      },
      onError: (err: ApiError<ApiGenericResponse422<PhoneChangeRequestType>>) => {
        switch (err.code) {
          case 422:
            setError(err.payload!.errors.phone_number!.join('\n'));
            break;

          default:
            setError('Erro, aguarde e tente novamente.');
            break;
        }

      },
      onSettled: () => {
        setIsLoading(false);
        console.log("Sempre chamado, como se fosse um finally");
      },
    });

  }, [cooldown, phoneChangeMutation, router, setPhoneAutoSendAllowed]);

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
            error={error}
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
                    e.target.value = maskPhone(e.target.value);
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
