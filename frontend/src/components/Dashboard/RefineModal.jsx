import { useState } from 'react';
import { RefreshCw, X, ArrowRight, Loader2 } from 'lucide-react';

const RefineModal = ({ idea, currentData, onClose, onRefined }) => {
  const [refinement, setRefinement] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const suggestions = [
    'Make it more budget-friendly',
    'Focus on enterprise B2B',
    'Simplify the tech stack',
    'Add a social/gamification layer',
  ];

  const handleRefine = async () => {
    if (!refinement.trim()) return;
    setIsLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/refine`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalIdea: idea, refinement, previousData: currentData }),
      });
      const refined = await res.json();
      onRefined(refined, refinement);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0e1014] border border-white/10 rounded-3xl p-8 w-full max-w-lg shadow-2xl animate-fade-in overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 bg-neonGreen/10 blur-[60px] rounded-full pointer-events-none" />

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center">
            <RefreshCw className="w-5 h-5 text-neonGreen mr-3" />
            <h3 className="text-lg font-bold font-mono text-white tracking-widest uppercase">Refine_Plan</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <p className="text-[13px] text-gray-400 font-mono mb-6 relative z-10">
          <span className="text-neonGreen mr-2">&#x2192;</span>
          What should we improve in the current plan?
        </p>

        <div className="flex flex-wrap gap-2 mb-5 relative z-10">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setRefinement(s)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold tracking-wider transition-all border ${
                refinement === s
                  ? 'bg-neonGreen/20 border-neonGreen/50 text-neonGreen'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-neonGreen/30 hover:text-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <textarea
          value={refinement}
          onChange={(e) => setRefinement(e.target.value)}
          placeholder="> Describe what to refine..."
          rows={3}
          className="w-full bg-[#050608] border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 font-mono text-[13px] focus:outline-none focus:border-neonGreen/50 resize-none mb-6 relative z-10"
        />

        <button
          onClick={handleRefine}
          disabled={!refinement.trim() || isLoading}
          className={`w-full py-3.5 rounded-xl font-mono font-bold tracking-widest flex items-center justify-center transition-all text-[13px] relative z-10 ${
            refinement.trim() && !isLoading
              ? 'bg-neonGreen/20 hover:bg-neonGreen/30 border border-neonGreen/40 text-neonGreen shadow-[0_0_15px_rgba(0,196,154,0.1)] hover:shadow-[0_0_25px_rgba(0,196,154,0.2)]'
              : 'bg-white/5 border border-white/5 text-gray-600 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> RECOMPILING_ARCHITECTURE...</>
          ) : (
            <>EXECUTE_REFINEMENT <ArrowRight className="w-4 h-4 ml-2" /></>
          )}
        </button>
      </div>
    </div>
  );
};

export default RefineModal;
