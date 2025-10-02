import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerFormSchema, RegisterFormData, formatDocument } from "../schemas/register.schema.zod";
import { RegisterFailureResponse, RegisterResponse200, RegisterUserRequestType } from "../types/register.type";

import Input from "../../../shared/components/Input";
import { BaseForm } from "../../../components/forms";
import { RadioGroup } from "../../../shared/components/RadioButton";
import DateOfBirthSelect from "../../../shared/components/DateOfBirthSelect";
import { useAuthStore } from "../../auth/store/auth.store";
import { useRegisterStore } from "../store/register.store";
import { router } from "../../../router";

import { CreditCard, Building2, User, Mail, Phone, Lock, FileText, MapPin, Briefcase, Eye, EyeOff } from "lucide-react";
import { useRegisterMutation } from "../mutators/register.mutation";
import { ApiError, isApiGenericResponse422 } from "../../../shared/services/api";
import { handleFormErrors } from "../../../shared/utils";
import maskCEP from "../../../shared/masks/cep.mask";
import maskPhone from "../../../shared/masks/phone.mask";

const ACCOUNT_TYPE_OPTIONS = [
  {
    value: "individual",
    label: "Pessoa Física",
    description: "Para pessoas físicas (CPF)",
    icon: <User className="h-5 w-5" />,
  },
  {
    value: "business",
    label: "Pessoa Jurídica",
    description: "Para empresas (CNPJ)",
    icon: <Building2 className="h-5 w-5" />,
  },
];

export default function RegisterPage() {
  const { setTokensFromData, setAuthenticated } = useAuthStore();
  const { setEmailAutoSendAllowed, setPhoneAutoSendAllowed, setPendingRegister, setEmailIsPending, setPhoneIsPending } = useRegisterStore();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      type: "individual",
      name: "",
      email: "",
      phone_number: "",
      password: "",
      password_confirmation: "",
      document: "",
      zipCode: "",
      birthdate: "",
    } as RegisterFormData,
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { register, control, setError, formState: { errors } } = form;
  const type = useWatch({ control, name: "type" });

  const prepareFormData = (data: RegisterFormData): RegisterUserRequestType => ({
    ...data,
    document: data.document.replace(/\D/g, ""),
    phone_number: '+55' + data.phone_number.replace(/\D/g, ""),
    zipCode: data.zipCode.replace(/\D/g, ""),
  });


  const registerMutation = useRegisterMutation();

  const handleFormSubmit = (data: RegisterFormData) => {

    setIsLoading(true);

    const formData = prepareFormData(data);

    registerMutation.mutate(formData, {

      onSuccess: (res: RegisterResponse200) => {

        console.log(res.data.tokens);
        setTokensFromData(res.data.tokens);
        setPendingRegister(true);
        setEmailIsPending(true);
        setPhoneIsPending(true);
        setAuthenticated(true);
        setEmailAutoSendAllowed(true);
        setPhoneAutoSendAllowed(true);
        router.navigate({ to: '/register/email-confirmation' });
      },

      onError: (err: ApiError<RegisterFailureResponse>) => {
        switch (err.code) {
          case 422:
            if (isApiGenericResponse422(err)) {
              handleFormErrors(err.payload!.errors, setError);
            }
            break;

          default:
            console.log('Erro interno, aguarde e tente novamente.');
            break;
        }
      },
      onSettled: () => {
        setIsLoading(false);
        console.log("Sempre chamado, como se fosse um finally");
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8 sm:space-y-10">
        <header className="text-center">
          <div className="flex justify-center">
            <div className="bg-blue-100 p-4 rounded-full">
              <CreditCard className="h-12 w-12 sm:h-14 sm:w-14 text-blue-600" />
            </div>
          </div>
          <h2 className="mt-6 sm:mt-8 text-3xl sm:text-4xl font-bold text-slate-900">
            Crie sua conta
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Comece a receber pagamentos hoje mesmo
          </p>
        </header>

        <div className="bg-white p-8 sm:p-10 rounded-xl shadow-lg border-t-4 border-t-blue-600">
          <BaseForm<RegisterFormData>
            form={form}
            onSubmit={handleFormSubmit}
            isLoading={isLoading}
            submitButtonText="Criar Conta"
            submitButtonClassName="w-full py-4 text-lg font-medium shadow-md hover:shadow-lg transition-all mt-6"
          >
            <div className="space-y-6 sm:space-y-8">
              <RadioGroup
                name="type"
                value={type}
                onChange={(val) => form.setValue("type", val as "individual" | "business")}
                options={ACCOUNT_TYPE_OPTIONS}
                label="Tipo de Conta"
                error={errors.type?.message}
              />

              <Input
                {...register("name")}
                label={type === "business" ? "Nome do Responsável" : "Nome Completo"}
                placeholder="João Silva"
                error={errors.name?.message}
                addon={{ icon: <User className="h-5 w-5" /> }}
                className="py-3"
              />

              {type === "business" && (
                <Input
                  {...register("company_name")}
                  label="Razão Social"
                  placeholder="Empresa LTDA"
                  error={type === "business" ? errors.company_name?.message : undefined}
                  addon={{ icon: <Building2 className="h-5 w-5" /> }}
                  className="py-3"
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  {...register("email")}
                  type="email"
                  label="Email"
                  placeholder="seu@email.com"
                  error={errors.email?.message}
                  addon={{ icon: <Mail className="h-5 w-5" /> }}
                  className="py-3"
                />

                <Controller
                  control={control}
                  name="phone_number"
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="tel"
                      label="Telefone"
                      placeholder="(11) 99999-9999"
                      autoComplete="tel"
                      error={errors.phone_number?.message}
                      addon={{ icon: <Phone className="h-5 w-5" />, text: "+55", position: "left" }}
                      className="py-3"
                      onChange={(e) => {
                        const formattedValue = maskPhone(e.target.value);
                        field.onChange(formattedValue);
                      }}
                    />
                  )}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative">
                  <Input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    label="Senha"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={errors.password?.message}
                    hint="Mínimo 8 caracteres com maiúscula, minúscula e número"
                    addon={{
                      icon: <Lock className="h-5 w-5" />,
                    }}
                    icon={<Lock className="h-5 w-5" />}
                    className="py-3"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-9 text-slate-500 hover:text-slate-700 focus:outline-none"
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="relative">
                  <Input
                    {...register("password_confirmation")}
                    type={showPasswordConfirmation ? "text" : "password"}
                    label="Confirmar Senha"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    error={errors.password_confirmation?.message}
                    addon={{
                      icon: <Lock className="h-5 w-5" />,
                    }}
                    className="py-3"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswordConfirmation(!showPasswordConfirmation)
                    }
                    className="absolute right-3 top-9 text-slate-500 hover:text-slate-700 focus:outline-none"
                    aria-label={
                      showPasswordConfirmation
                        ? "Ocultar senha"
                        : "Mostrar senha"
                    }
                  >
                    {showPasswordConfirmation ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Controller
                  control={control}
                  name="document"
                  render={({ field }) => (
                    <Input
                      {...field}
                      label={type === "business" ? "CNPJ" : "CPF"}
                      placeholder={type === "business" ? "00.000.000/0000-00" : "000.000.000-00"}
                      error={errors.document?.message}
                      addon={{ icon: <FileText className="h-5 w-5" /> }}
                      className="py-3"
                      onChange={(e) => {
                        const formattedValue = formatDocument(e.target.value, type);
                        field.onChange(formattedValue);
                      }}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="zipCode"
                  render={({ field }) => (
                    <Input
                      {...field}
                      label="CEP"
                      placeholder="00000-000"
                      error={errors.zipCode?.message}
                      addon={{ icon: <MapPin className="h-5 w-5" /> }}
                      className="py-3"
                      onChange={(e) => {
                        const formattedValue = maskCEP(e.target.value);
                        console.log(formattedValue)
                        field.onChange(formattedValue);
                      }}
                    />
                  )}
                />
              </div>

              {type === "individual" && (
                <Controller
                  control={control}
                  name="birthdate"
                  render={({ field }) => (
                    <DateOfBirthSelect
                      label="Data de Nascimento"
                      value={field.value}
                      onChange={field.onChange}
                      error={type === "individual" ? errors.birthdate?.message : undefined}
                      className="py-3"
                      hint="Você deve ser maior de 18 anos"
                    />
                  )}
                />
              )}

              {type === "business" && (
                <Input
                  {...register("business_area")}
                  label="Ramo de Atuação"
                  placeholder="E-commerce, Varejo, Serviços..."
                  error={type === "business" ? errors.business_area?.message : undefined}
                  addon={{ icon: <Briefcase className="h-5 w-5" /> }}
                  className="py-3"
                />
              )}
            </div>
          </BaseForm>

          <div className="text-center border-t border-slate-200 pt-6 mt-8">
            <p className="text-base text-slate-600">
              Já tem uma conta?{" "}
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Faça login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
