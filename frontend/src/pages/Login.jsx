import { useState, useEffect } from 'react';
import { Terminal, Lock, Mail, ArrowRight, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [currentUser, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError(null);
    try {
      login(email, password);
      navigate('/dashboard');
    } catch (err) {
      if (err.message === 'AUTH_USER_NOT_FOUND') {
        setError('IDENTITY_NOT_FOUND: This email is not registered in our core. Please initialize a new profile.');
      } else if (err.message === 'AUTH_INVALID_PASSWORD') {
        setError('ACCESS_DENIED: Invalid passkey. Please check your credentials.');
      } else {
        setError('SYSTEM_FAILURE: Unable to establish authentication link.');
      }
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 mt-[-40px]">
      <div className="w-full max-w-md bg-darkCard/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-neonGreen/20 blur-[60px] rounded-full pointer-events-none"></div>
        
        <div className="text-center mb-8 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-neonGreen/10 flex items-center justify-center mx-auto mb-4 border border-neonGreen/20 shadow-[0_0_20px_rgba(0,255,204,0.15)]">
            <Terminal className="w-8 h-8 text-neonGreen" />
          </div>
          <h2 className="text-2xl font-bold font-mono text-white tracking-widest uppercase">Ideaforge_Auth</h2>
          <p className="text-gray-400 mt-2 text-sm font-mono">Access your product workspace</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-mono animate-shake flex items-start">
            <AlertTriangle className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0" />
            <span>[CRITICAL_WARN]: {error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div className="space-y-1">
            <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">Ident_Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#050608] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-neonGreen/50 transition-all font-mono"
                placeholder="user@system.net"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">Passkey</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-500" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#050608] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-neonGreen/50 transition-all font-mono"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-neonGreen/20 hover:bg-neonGreen/30 border border-neonGreen/40 rounded-xl text-neonGreen font-bold font-mono tracking-widest flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,255,204,0.1)] hover:shadow-[0_0_20px_rgba(0,255,204,0.3)] mt-6"
          >
            EXECUTE_LOGIN <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500 relative z-10 font-mono tracking-widest uppercase">
          NOT_REGISTERED? <Link to="/signup" className="text-neonGreen hover:text-white transition-colors">INITIALIZE_PROFILE</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
