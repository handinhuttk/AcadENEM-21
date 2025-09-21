import React, { useState } from 'react';
import { Mail, Lock } from '../components/icons/Icons';

const SUPABASE_URL = 'https://feijsmemwalchxtnwdpt.supabase.co';
// This is a public anon key and is safe to be exposed in client-side code.
const SUPABASE_ANON_KEY = 'sb_publishable_RlNRLdVf52J4XpYwJY-YAg_qhNwt0KL';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const getFriendlyErrorMessage = (errorData: any): string => {
    const message = errorData?.msg || errorData?.error_description || errorData?.message || '';

    if (typeof message === 'string') {
        const lowerCaseMessage = message.toLowerCase();
        if (lowerCaseMessage.includes('user already registered')) {
            return 'Este e-mail já está cadastrado. Tente fazer login.';
        }
        if (lowerCaseMessage.includes('password should be at least')) {
            return 'Sua senha é muito curta. Use pelo menos 6 caracteres.';
        }
        if (lowerCaseMessage.includes('invalid format')) {
            return 'O formato do e-mail parece estar incorreto.';
        }
        if (lowerCaseMessage.includes('invalid login credentials')) {
            return 'E-mail ou senha inválidos.';
        }
    }

    // Per user request, show the actual error message from Supabase if it's not one of the common ones.
    if (message) {
        return message;
    }

    // Fallback for unexpected errors.
    return 'Ocorreu um erro. Tente novamente.';
};

const Logo = () => (
    <div className="flex items-center justify-center mx-auto mb-6">
      <svg width="36" height="36" viewBox="0 0 36 36" className="mr-3">
        <rect x="4" y="22" width="7" height="10" rx="2" fill="#FF9E64" />
        <rect x="14" y="12" width="7" height="20" rx="2" fill="#06D6A0" />
        <rect x="24" y="2" width="7" height="30" rx="2" fill="#4361EE" />
      </svg>
      <h1 className="font-poppins text-4xl font-bold">
        <span className="text-light-text">Acad</span>
        <span className="text-primary">ENEM</span>
        <span className="text-light-text ml-2">21</span>
      </h1>
    </div>
);


const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [showConfirmationMessage, setShowConfirmationMessage] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = isRegistering 
      ? `${SUPABASE_URL}/auth/v1/signup` 
      : `${SUPABASE_URL}/auth/v1/token?grant_type=password`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (isRegistering && data.id) {
          // Registration successful, show confirmation message.
          setShowConfirmationMessage(true);
        } else if (!isRegistering && data.access_token) {
          // Login successful, proceed to app
          onLoginSuccess();
        } else {
           // Handle unexpected successful response format
           setError(data.error_description || data.msg || 'Resposta inesperada do servidor.');
        }
      } else {
        // Enhanced logging for easier debugging
        console.error('Supabase Auth Error Response:', JSON.stringify(data, null, 2));
        const friendlyError = getFriendlyErrorMessage(data);
        setError(friendlyError);
      }
    } catch (err) {
      console.error('Network or parsing error:', err);
      setError('Não foi possível conectar. Verifique sua conexão com a internet.');
    } finally {
      setLoading(false);
    }
  };
  
  if (showConfirmationMessage) {
    return (
      <div className="bg-light-bg min-h-screen flex items-center justify-center font-sans">
        <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-light-bg rounded-3xl shadow-2xl overflow-hidden flex flex-col p-8 justify-center text-center">
            <Mail className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-poppins text-2xl font-bold text-light-text mb-4">Verifique seu e-mail</h1>
            <p className="text-gray-500 mb-8">
                Enviamos um link de confirmação para <strong>{email}</strong>. Por favor, clique no link para ativar sua conta antes de fazer o login.
            </p>
            <button
                onClick={() => {
                    setShowConfirmationMessage(false);
                    setIsRegistering(false); // Go back to login mode
                    setEmail('');
                    setPassword('');
                }}
                className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/30 hover:bg-opacity-90 transition-all duration-300"
            >
                Voltar para o Login
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light-bg min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-light-bg rounded-3xl shadow-2xl overflow-hidden flex flex-col p-8 justify-center">
        <div className="text-center mb-10">
          <Logo />
          <h2 className="font-poppins text-2xl font-bold text-light-text">{isRegistering ? 'Crie sua conta' : 'Bem-vindo(a) de volta!'}</h2>
          <p className="text-gray-500 text-sm">{isRegistering ? 'Comece sua jornada de 21 dias.' : 'Faça login para continuar.'}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              placeholder="seu@email.com"
              aria-label="Endereço de e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-light-card border border-light-border rounded-lg py-3 pl-10 pr-4 text-light-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              placeholder="Sua senha"
              aria-label="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full bg-light-card border border-light-border rounded-lg py-3 pl-10 pr-4 text-light-text placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/30 hover:bg-opacity-90 transition-all duration-300 disabled:bg-opacity-50 flex items-center justify-center"
          >
            {loading ? <Spinner /> : (isRegistering ? 'Cadastrar' : 'Entrar')}
          </button>
        </form>

        <div className="text-center mt-6">
          <button onClick={() => { setIsRegistering(!isRegistering); setError(null); }} className="text-sm text-gray-500 hover:text-primary">
            {isRegistering ? 'Já tem uma conta?' : 'Não tem uma conta?'} <span className="font-bold text-primary">{isRegistering ? 'Faça login' : 'Cadastre-se'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Spinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

export default LoginScreen;