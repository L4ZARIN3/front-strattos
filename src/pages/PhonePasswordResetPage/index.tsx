import PageContainer from '../../shared/components/PageContainer';
import Card from '../../shared/components/Card';
import PhonePasswordResetForm from '../../features/recovery/pages/recovery-password-by-phone.page';

export function PhonePasswordResetPage() {
  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-slate-50 to-slate-100">
        <Card className="w-full max-w-md p-6 shadow-lg border-t-4 border-t-blue-600">
          <PhonePasswordResetForm />
        </Card>
      </div>
    </PageContainer>
  );
}

export default PhonePasswordResetPage;