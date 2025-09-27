import { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../../features/auth/store/auth.store';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../../shared/components/Button';
import Input from '../../shared/components/Input';
import Modal from '../../shared/components/Modal';
import { ProfileSkeleton } from '../../features/profile/components/ProfileSkeleton';
import { FacebookSkeletonSecurityCard } from '../../components/feedback/SkeletonLoader';
import { emailSchema, passwordSchema, otpSchema } from '../../shared/validators';
import { profileService } from '../../shared/services/profileService';
import { z } from 'zod';
import { Lock, Mail, Smartphone, X, User, Shield, Clock } from 'lucide-react';

const changeEmailSchema = z.object({
  newEmail: emailSchema,
  currentPassword: passwordSchema,
  otp: otpSchema,
});

const changePasswordSchema = z.object({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
  confirmPassword: passwordSchema,
  otp: otpSchema,
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
});

const resetOtpSchema = z.object({
  currentOtp: otpSchema,
  currentPassword: passwordSchema,
});

type ChangeEmailData = z.infer<typeof changeEmailSchema>;
type ChangePasswordData = z.infer<typeof changePasswordSchema>;
type ResetOtpData = z.infer<typeof resetOtpSchema>;

export default function ProfileSettingsPage() {
  const { user, updateUser } = useAuthStore();
  const [activeModal, setActiveModal] = useState<'email' | 'password' | 'otp' | 'email-confirmation' | null>(null);
  
  const [loadingStates, setLoadingStates] = useState({
    profile: true,
    personalInfo: true,
    securityCards: true,
    emailChange: false,
    passwordChange: false,
    otpReset: false,
    emailConfirmation: false
  });
  
  const [success, setSuccess] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [emailSession, setEmailSession] = useState<string>('');
  const [userData, setUserData] = useState<any>(null);

  const emailForm = useForm<ChangeEmailData>({
    resolver: zodResolver(changeEmailSchema),
    defaultValues: {
      newEmail: '',
      currentPassword: '',
      otp: ''
    }
  });

  const passwordForm = useForm<ChangePasswordData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const otpForm = useForm<ResetOtpData>({
    resolver: zodResolver(resetOtpSchema),
    defaultValues: {
      currentOtp: '',
      currentPassword: ''
    }
  });

  const handleEmailChange = async (data: ChangeEmailData) => {
    setLoadingStates(prev => ({ ...prev, emailChange: true }));
    setError('');
    try {
      const response = await profileService.updateEmail({
        newEmail: data.newEmail,
        currentPassword: data.currentPassword,
        otp: data.otp
      });
      
      if (response.status) {
        setEmailSession(response.data?.session || '');
        setActiveModal('email-confirmation');
        emailForm.reset();
      } else {

        switch (response?.flag) {
          case 'OTP_NOT_SETUP':
            setError('O usuário não possui OTP configurado. Configure o OTP antes de alterar o email.');
            break;
          case 'INVALID_OTP':
            setError('Código OTP inválido. Verifique e tente novamente.');
            break;
          case 'INVALID_PASSWORD':
            setError('Senha atual incorreta. Verifique e tente novamente.');
            break;
          default:
            setError(response.message || 'Erro ao iniciar processo de alteração de email');
            break;
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Erro ao alterar email');
      console.error('Erro ao alterar email:', err);
    } finally {
      setLoadingStates(prev => ({ ...prev, emailChange: false }));
    }
  };

  const handlePasswordChange = async (_data: ChangePasswordData) => {
    setLoadingStates(prev => ({ ...prev, passwordChange: true }));
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Senha alterada com sucesso!');
      setActiveModal(null);
      passwordForm.reset();
    } catch (error) {
      console.error('Erro ao alterar senha:', error);
    } finally {
      setLoadingStates(prev => ({ ...prev, passwordChange: false }));
    }
  };

  const handleOtpReset = async (_data: ResetOtpData) => {
    setLoadingStates(prev => ({ ...prev, otpReset: true }));
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('OTP resetado com sucesso! Configure novamente no seu aplicativo.');
      setActiveModal(null);
      otpForm.reset();
    } catch (error) {
      console.error('Erro ao resetar OTP:', error);
    } finally {
      setLoadingStates(prev => ({ ...prev, otpReset: false }));
    }
  };
  
  // Função para simular duração mínima de carregamento
  const withMinimumDuration = async (promise: Promise<any>, minDuration = 1000) => {
    const startTime = Date.now();
    const result = await promise;
    const elapsed = Date.now() - startTime;
    
    if (elapsed < minDuration) {
      await new Promise(resolve => setTimeout(resolve, minDuration - elapsed));
    }
    
    return result;
  };

  // Buscar dados do usuário com estados individuais
  const fetchUserData = async () => {
    setLoadingStates({
      profile: true,
      personalInfo: true,
      securityCards: true,
      emailChange: false,
      passwordChange: false,
      otpReset: false,
      emailConfirmation: false
    });
    
    try {
      const response = await withMinimumDuration(
        profileService.getProfileData(),
        500
      );
      
      if (response.status) {
        setUserData(response.data);
        
        // Simular carregamento sequencial para melhor UX
        setTimeout(() => {
          setLoadingStates(prev => ({ ...prev, personalInfo: false }));
        }, 500);
        
        setTimeout(() => {
          setLoadingStates(prev => ({ ...prev, securityCards: false }));
        }, 1000);
        
        setTimeout(() => {
          setLoadingStates(prev => ({ ...prev, profile: false }));
        }, 1500);
      } else {
        setError('Erro ao obter dados do usuário');
        setLoadingStates({
          profile: false,
          personalInfo: false,
          securityCards: false,
          emailChange: false,
          passwordChange: false,
          otpReset: false,
          emailConfirmation: false
        });
      }
    } catch (err: any) {
      setError(err?.message || 'Erro ao obter dados do usuário');
      console.error('Erro ao obter dados do usuário:', err);
      setLoadingStates({
        profile: false,
        personalInfo: false,
        securityCards: false,
        emailChange: false,
        passwordChange: false,
        otpReset: false,
        emailConfirmation: false
      });
    }
  };

  // Formulário para confirmação de código de email
  const emailConfirmationForm = useForm<{code: string}>({  
    resolver: zodResolver(z.object({code: z.string().min(1, 'Código é obrigatório')})),
    defaultValues: {
      code: ''
    }
  });
  
  // Função para confirmar alteração de email
  const handleEmailConfirmation = async (data: {code: string}) => {
    setLoadingStates(prev => ({ ...prev, emailConfirmation: true }));
    setError('');
    try {
      const response = await profileService.confirmEmailUpdate({
        code: data.code,
        session: emailSession
      });
      
      if (response.status) {
        updateUser({ ...user!, email: emailForm.getValues().newEmail });
        setSuccess('Email atualizado com sucesso!');
        setActiveModal(null);
        emailConfirmationForm.reset();
      } else {
        setError(response.message || 'Erro ao confirmar alteração de email');
      }
    } catch (err: any) {
      setError(err?.message || 'Erro ao confirmar alteração de email');
      console.error('Erro ao confirmar alteração de email:', err);
    } finally {
      setLoadingStates(prev => ({ ...prev, emailConfirmation: false }));
    }
  };

  // Carregar dados do usuário ao montar o componente
  const dataFetchedRef = useRef(false);
  
  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    
    fetchUserData();
  }, []);

  // Renderizar skeleton se qualquer estado de loading estiver ativo
  const isLoading = loadingStates.profile || loadingStates.personalInfo || loadingStates.securityCards;

  return (
    <>
      {isLoading ? (
        <ProfileSkeleton />
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Configurações do Perfil
                </h1>
                <p className="text-slate-600 mt-1">
                  Gerencie suas informações pessoais e de segurança
                </p>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 shadow-sm animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm font-medium text-green-700">{success}</p>
              </div>
            </div>
          )}
          
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-4 shadow-sm fixed top-4 right-4 left-4 z-[100] max-w-md mx-auto animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <p className="text-sm font-medium text-red-700">{error}</p>
                </div>
                <button 
                  onClick={() => setError('')} 
                  className="ml-2 text-red-400 hover:text-red-600 transition-colors duration-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <div className="space-y-8">
            {/* User Info Card */}
            <div className="animate-in fade-in duration-500 slide-in-from-bottom-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="p-6 sm:p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <Shield className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">Informações Pessoais</h2>
                      <p className="text-sm text-slate-600">Dados da sua conta</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      {/* Nome */}
                      <div className="group animate-in fade-in duration-300 delay-100">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Nome</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200">
                          <p className="text-sm font-medium text-slate-900">{userData?.user?.name || user?.name || '-'}</p>
                        </div>
                      </div>
                      
                      {/* Email */}
                      <div className="group animate-in fade-in duration-300 delay-200">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200">
                          <p className="text-sm font-medium text-slate-900">{userData?.user?.email || user?.email || '-'}</p>
                        </div>
                      </div>
                      
                      {/* Documento */}
                      <div className="group animate-in fade-in duration-300 delay-300">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Documento</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200">
                          <p className="text-sm font-medium text-slate-900">
                            {userData?.profile?.document_number ? 
                              `${userData.profile.type === 'individual' ? 'CPF' : 'CNPJ'}: ${userData.profile.document_number}` : 
                              user?.documentType ? `${user.documentType}: ${user.document}` : '-'}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {/* Telefone */}
                      <div className="group animate-in fade-in duration-300 delay-100">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Telefone</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200">
                          <p className="text-sm font-medium text-slate-900">{userData?.phone?.phone_number || user?.phone || '-'}</p>
                        </div>
                      </div>
                      
                      {/* CEP */}
                      <div className="group animate-in fade-in duration-300 delay-200">
                        <label className="block text-sm font-medium text-slate-700 mb-2">CEP</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200">
                          <p className="text-sm font-medium text-slate-900">{user?.zipCode || '-'}</p>
                        </div>
                      </div>
                      
                      {/* Membro desde */}
                      <div className="group animate-in fade-in duration-300 delay-300">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Membro desde</label>
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 group-hover:border-slate-300 transition-colors duration-200 flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-slate-500" />
                          <p className="text-sm font-medium text-slate-900">
                            {userData?.user?.created_at ? 
                              new Date(userData.user.created_at.replace(' ', 'T')).toLocaleDateString('pt-BR') : 
                              user?.createdAt ? new Date(user.createdAt).toLocaleDateString('pt-BR') : '-'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Configurações de Segurança</h2>
                  <p className="text-sm text-slate-600">Gerencie suas credenciais e autenticação</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loadingStates.securityCards ? (
                  <>
                    <div className="animate-in fade-in duration-300">
                      <FacebookSkeletonSecurityCard />
                    </div>
                    <div className="animate-in fade-in duration-300 delay-100">
                      <FacebookSkeletonSecurityCard />
                    </div>
                    <div className="animate-in fade-in duration-300 delay-200">
                      <FacebookSkeletonSecurityCard />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="animate-in fade-in duration-500 slide-in-from-bottom-4">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
                        <div className="p-6 text-center space-y-4">
                          <div className="flex justify-center">
                            <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors duration-300">
                              <Mail className="h-8 w-8 text-blue-600" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 mb-2">Alterar Email</h3>
                            <p className="text-sm text-slate-600">
                              Requer OTP e senha atual para confirmação
                            </p>
                          </div>
                          <Button
                            onClick={() => setActiveModal('email')}
                            variant="outline"
                            className="w-full group-hover:border-blue-300 group-hover:text-blue-700 transition-all duration-300"
                          >
                            Alterar Email
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="animate-in fade-in duration-500 slide-in-from-bottom-4 delay-100">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
                        <div className="p-6 text-center space-y-4">
                          <div className="flex justify-center">
                            <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors duration-300">
                              <Lock className="h-8 w-8 text-blue-600" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 mb-2">Alterar Senha</h3>
                            <p className="text-sm text-slate-600">
                              Requer OTP e senha atual para confirmação
                            </p>
                          </div>
                          <Button
                            onClick={() => setActiveModal('password')}
                            variant="outline"
                            className="w-full group-hover:border-blue-300 group-hover:text-blue-700 transition-all duration-300"
                          >
                            Alterar Senha
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="animate-in fade-in duration-500 slide-in-from-bottom-4 delay-200">
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
                        <div className="p-6 text-center space-y-4">
                          <div className="flex justify-center">
                            <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors duration-300">
                              <Smartphone className="h-8 w-8 text-blue-600" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 mb-2">Resetar OTP</h3>
                            <p className="text-sm text-slate-600">
                              Requer OTP atual e senha para reset
                            </p>
                          </div>
                          <Button
                            onClick={() => setActiveModal('otp')}
                            variant="outline"
                            className="w-full group-hover:border-blue-300 group-hover:text-blue-700 transition-all duration-300"
                          >
                            Resetar OTP
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Modals */}
          <Modal
            isOpen={activeModal === 'email'}
            onClose={() => setActiveModal(null)}
            title="Alterar Email"
            subtitle="Digite suas credenciais para confirmar a alteração"
          >
            <form onSubmit={emailForm.handleSubmit(handleEmailChange)} className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 bg-blue-100 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <p className="text-sm text-blue-700 leading-relaxed">
                    É necessário ter o OTP configurado para alterar o email. Se você não possui OTP configurado, entre em contato com o suporte.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Input
                  {...emailForm.register('newEmail')}
                  type="email"
                  label="Novo Email"
                  placeholder="novo@email.com"
                  autoComplete="off"
                  error={emailForm.formState.errors.newEmail?.message}
                />
                <Input
                  {...emailForm.register('currentPassword')}
                  type="password"
                  label="Senha Atual"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  error={emailForm.formState.errors.currentPassword?.message}
                />
                <Input
                  {...emailForm.register('otp')}
                  type="text"
                  label="Código OTP"
                  placeholder="123456"
                  maxLength={6}
                  error={emailForm.formState.errors.otp?.message}
                />
              </div>
              
              <div className="flex space-x-3 pt-2">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  Confirmar Alteração
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal>

          <Modal
            isOpen={activeModal === 'password'}
            onClose={() => setActiveModal(null)}
            title="Alterar Senha"
            subtitle="Digite suas credenciais para confirmar a alteração"
          >
            <form onSubmit={passwordForm.handleSubmit(handlePasswordChange)} className="space-y-6">
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 bg-amber-100 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  </div>
                  <p className="text-sm text-amber-700 leading-relaxed">
                    É necessário ter o OTP configurado para alterar a senha. Se você não possui OTP configurado, entre em contato com o suporte.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Input
                  {...passwordForm.register('currentPassword')}
                  type="password"
                  label="Senha Atual"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  error={passwordForm.formState.errors.currentPassword?.message}
                />
                <Input
                  {...passwordForm.register('newPassword')}
                  type="password"
                  label="Nova Senha"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  error={passwordForm.formState.errors.newPassword?.message}
                />
                <Input
                  {...passwordForm.register('confirmPassword')}
                  type="password"
                  label="Confirmar Nova Senha"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  error={passwordForm.formState.errors.confirmPassword?.message}
                />
                <Input
                  {...passwordForm.register('otp')}
                  type="text"
                  label="Código OTP"
                  placeholder="123456"
                  maxLength={6}
                  error={passwordForm.formState.errors.otp?.message}
                />
              </div>
              
              <div className="flex space-x-3 pt-2">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  Confirmar Alteração
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal>

          <Modal
            isOpen={activeModal === 'otp'}
            onClose={() => setActiveModal(null)}
            title="Resetar OTP"
            subtitle="Digite suas credenciais para resetar o OTP"
          >
            <form onSubmit={otpForm.handleSubmit(handleOtpReset)} className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 bg-purple-100 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <p className="text-sm text-purple-700 leading-relaxed">
                    Após o reset, você receberá um novo QR Code para configurar o OTP em seu aplicativo autenticador.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Input
                  {...otpForm.register('currentOtp')}
                  type="text"
                  label="OTP Atual"
                  placeholder="123456"
                  maxLength={6}
                  error={otpForm.formState.errors.currentOtp?.message}
                />
                <Input
                  {...otpForm.register('currentPassword')}
                  type="password"
                  label="Senha Atual"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  error={otpForm.formState.errors.currentPassword?.message}
                />
              </div>
              
              <div className="flex space-x-3 pt-2">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  Resetar OTP
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal>

          <Modal
            isOpen={activeModal === 'email-confirmation'}
            onClose={() => setActiveModal(null)}
            title="Confirmar Novo Email"
            subtitle="Digite o código de confirmação enviado para seu novo email"
          >
            <form onSubmit={emailConfirmationForm.handleSubmit(handleEmailConfirmation)} className="space-y-6">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-1 bg-emerald-100 rounded-full mt-0.5">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                  <p className="text-sm text-emerald-700 leading-relaxed">
                    Verifique sua caixa de entrada e spam. O código de confirmação foi enviado para seu novo email.
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Input
                  {...emailConfirmationForm.register('code')}
                  type="text"
                  label="Código de Confirmação"
                  placeholder="Digite o código recebido"
                  error={emailConfirmationForm.formState.errors.code?.message}
                />
              </div>
              
              <div className="flex space-x-3 pt-2">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  Confirmar Email
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal>
        </div>
      </div>
      )}
    </>
  );
}
