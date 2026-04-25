import { Plus, History, TerminalSquare, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { history } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <aside className={`fixed md:relative z-40 h-full bg-[#050608]/95 backdrop-blur-3xl border-r border-white/5 transition-all duration-300 ${isOpen ? 'w-72 opacity-100' : 'w-0 opacity-0 -translate-x-full md:translate-x-0 overflow-hidden'}`}>
      <div className={`flex flex-col h-full p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} style={{ width: '18rem' }}>
        {/* Close button for both mobile and desktop */}
        <button 
          className="absolute top-4 right-4 p-1.5 text-gray-500 hover:text-white transition-colors hover:bg-white/5 rounded-lg" 
          onClick={() => setIsOpen(false)}
        >
          <X size={18}/>
        </button>

        {/* New project — navigates to fresh dashboard, does NOT close sidebar on desktop */}
        <button 
          onClick={() => { navigate('/dashboard'); setIsOpen(false); }}
          className="w-full py-3 bg-neonGreen/10 hover:bg-neonGreen/20 border border-neonGreen/30 rounded-xl text-neonGreen font-mono font-bold tracking-widest flex items-center justify-center transition-all mb-5 text-[12px]"
        >
          <Plus className="w-4 h-4 mr-2" /> NEW_PROJECT
        </button>

        <div className="flex items-center text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-4 px-2">
          <History className="w-3.5 h-3.5 mr-2" /> HISTORY_LOG
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
          {history.map((project) => (
            <button
              key={project.id}
              onClick={() => { navigate(`/dashboard/${project.id}`); setIsOpen(false); /* close only on mobile — desktop sidebar stays open */ }}
              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start group ${id === project.id ? 'bg-neonGreen/10 border-neonGreen/30 shadow-[0_0_10px_rgba(0,255,204,0.1)]' : 'bg-transparent border-transparent hover:bg-white/5'}`}
            >
              <TerminalSquare className={`w-4 h-4 mt-0.5 mr-3 flex-shrink-0 transition-colors ${id === project.id ? 'text-neonGreen' : 'text-gray-600 group-hover:text-neonGreen/50'}`} />
              <div className="truncate w-full">
                <p className={`text-[12px] font-mono truncate transition-colors ${id === project.id ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gray-300'}`}>
                  {project.idea}
                </p>
                <p className="text-[10px] text-gray-600 mt-1 font-mono">
                  {new Date(project.date).toLocaleDateString()}
                </p>
              </div>
            </button>
          ))}
          {history.length === 0 && (
            <div className="text-center p-6 border border-dashed border-white/10 rounded-xl mt-4 bg-white/[0.02]">
              <p className="text-[11px] text-gray-500 font-mono tracking-widest">NO_HISTORY_FOUND</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
