import { Sparkles, Code2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  return (
    <div className="flex-1 flex flex-col justify-center items-center max-w-4xl w-full mx-auto text-center px-6 animate-fade-in mt-[-40px] md:mt-[-80px]">
      <div className="inline-flex items-center justify-center space-x-2 bg-neonGreen/5 border border-neonGreen/20 px-4 py-1.5 rounded-full mb-6 md:mb-8 mx-auto">
        <Sparkles className="w-4 h-4 text-neonGreen" />
        <span className="text-[12px] md:text-sm font-mono text-neonGreen tracking-wide uppercase">Execute Initialization Sequence</span>
      </div>
      <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight font-sans text-white">
        Compile your next <span className="text-neonGreen drop-shadow-[0_0_25px_rgba(0,196,154,0.3)]">big idea.</span>
      </h2>
      <p className="text-base md:text-xl text-gray-400 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
        Input a raw concept. Ideaforge will synthesize a complete product architecture, execution roadmap, and minimum viable codebase in seconds.
      </p>
      
      <button 
        onClick={() => navigate(currentUser ? '/dashboard' : '/login')}
        className="px-8 py-4 bg-neonGreen/20 text-neonGreen border border-neonGreen/50 rounded-xl hover:bg-neonGreen/30 shadow-[0_0_25px_rgba(0,255,204,0.2)] hover:shadow-[0_0_35px_rgba(0,255,204,0.4)] transition-all font-mono font-bold tracking-widest text-lg flex items-center group"
      >
        <Code2 className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
        INITIALIZE_SYSTEM
      </button>
    </div>
  );
};

export default Home;
