// Importa todos os handlers de erro para registrá-los
import '../../features/register/errors/email.confirmation.errors';
// Importe outros handlers aqui conforme necessário
// import '../../features/auth/error-handlers/auth.error-handlers';
// import '../../features/profile/error-handlers/profile.error-handlers';

// Esta função não faz nada, apenas garante que os imports acima sejam executados
export function initializeErrorHandlers() {
  console.log('Error handlers initialized');
}