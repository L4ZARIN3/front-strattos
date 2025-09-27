
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import PageContainer from '../../shared/components/PageContainer';
import Text from '../../shared/components/Text';

export function PasswordResetPage() {
  const navigate = useNavigate();

  const handleMethodChoice = (method: 'email' | 'phone') => {
    navigate(method === 'email' ? '/password-reset/email' : '/password-reset/phone');
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
        <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
          </div>
          
          <Text as="h1" className="text-2xl font-bold text-center mb-6 text-slate-800">
            Recuperação de Senha
          </Text>
          
          <div className="space-y-6">
            <Text className="text-center mb-6 text-slate-600">
              Escolha como você deseja recuperar sua senha:
            </Text>
            
            <div className="space-y-4">
              <Button 
                onClick={() => handleMethodChoice('email')} 
                className="w-full py-3 text-base font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center"
              >
                <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Recuperar via Email
              </Button>
              
              <Button 
                onClick={() => handleMethodChoice('phone')} 
                className="w-full py-3 text-base font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center"
              >
                <svg className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Recuperar via SMS
              </Button>
            </div>
            
            <div className="text-center mt-6 border-t border-slate-200 pt-4">
              <Text className="text-sm text-slate-500 mb-2">Lembrou da sua senha?</Text>
              <Button 
                variant="outline" 
                onClick={handleGoToLogin}
                className="hover:bg-slate-100"
              >
                <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Voltar para o login
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}

export default PasswordResetPage;