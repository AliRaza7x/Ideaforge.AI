import { Terminal, LogOut, LayoutDashboard, Loader2, Menu, X, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      logout();
      navigate('/');
      setIsLoggingOut(false);
    }, 1500);
  };

  const navLinks = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT_US', path: '/about' },
  ];

  return (
    <header className="relative z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-darkBg/50 backdrop-blur-xl border-b border-white/5">
      <Link to="/" className="flex items-center cursor-pointer group" onClick={() => setIsMobileMenuOpen(false)}>
        <div className="w-10 h-10 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-4 border border-neonGreen/20 group-hover:bg-neonGreen/20 group-hover:border-neonGreen/50 transition-all shadow-[0_0_15px_rgba(0,196,154,0.1)]">
          <Terminal className="w-5 h-5 text-neonGreen" />
        </div>
        <h1 className="text-xl font-bold tracking-widest uppercase font-mono text-white">
          Ideaforge<span className="text-neonGreen">.ai</span>
        </h1>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8">
        {navLinks.map(link => (
          <Link key={link.path} to={link.path} className="text-[13px] font-mono font-bold text-gray-400 hover:text-neonGreen transition-colors tracking-widest">{link.label}</Link>
        ))}
        {currentUser ? (
          <div className="flex items-center space-x-6 border-l border-white/10 pl-6">
            <Link to="/dashboard" className="text-[13px] font-mono font-bold text-neonGreen flex items-center tracking-widest hover:text-white transition-colors">
              <LayoutDashboard className="w-4 h-4 mr-2" /> DASHBOARD
            </Link>
            <Link to="/profile" className="text-[13px] font-mono font-bold text-gray-400 flex items-center tracking-widest hover:text-neonGreen transition-colors">
              <User className="w-4 h-4 mr-2" /> PROFILE
            </Link>
            <button 
              onClick={handleLogout} 
              disabled={isLoggingOut}
              className={`text-[13px] font-mono font-bold flex items-center tracking-widest transition-colors ${
                isLoggingOut ? 'text-red-400 opacity-80 cursor-wait' : 'text-gray-500 hover:text-red-400'
              }`}
            >
              {isLoggingOut ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> TERMINATING...
                </>
              ) : (
                <>
                  <LogOut className="w-4 h-4 mr-2" /> EXIT
                </>
              )}
            </button>
          </div>
        ) : (
          <Link to="/login" className="px-6 py-2.5 rounded-lg bg-neonGreen/10 hover:bg-neonGreen/20 border border-neonGreen/30 text-[13px] font-bold font-mono text-neonGreen transition-all tracking-widest">
            AUTH_ACCESS
          </Link>
        )}
      </nav>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Overlay */}
      <div className={`fixed inset-0 top-[81px] z-40 bg-darkBg/95 backdrop-blur-2xl md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <nav className="flex flex-col p-8 space-y-6">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="text-lg font-mono font-bold text-gray-300 hover:text-neonGreen py-2 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {currentUser ? (
            <>
              <Link 
                to="/dashboard" 
                className="text-lg font-mono font-bold text-neonGreen py-2 border-b border-white/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                DASHBOARD
              </Link>
              <Link 
                to="/profile" 
                className="text-lg font-mono font-bold text-gray-300 py-2 border-b border-white/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                PROFILE
              </Link>
              <button 
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="text-left text-lg font-mono font-bold text-red-400 py-2"
              >
                {isLoggingOut ? 'TERMINATING...' : 'EXIT_SYSTEM'}
              </button>
            </>
          ) : (
            <Link 
              to="/login" 
              className="w-full text-center py-4 rounded-xl bg-neonGreen/10 border border-neonGreen/30 text-neonGreen font-bold font-mono tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              AUTH_ACCESS
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
