import { useState } from 'react';
import { GitCompare, X, ArrowRight, Loader2, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const CompareModal = ({ idea, onClose }) => {
  const [ideaB, setIdeaB] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCompare = async () => {
    if (!ideaB.trim()) return;
    setIsLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/compare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ideaA: idea, ideaB }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const ScoreBar = ({ value, color }) => (
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mt-1.5">
      <div className="h-full rounded-full" style={{ width: `${value}%`, background: color, boxShadow: `0 0 6px ${color}` }} />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0e1014] border border-white/10 rounded-3xl p-8 w-full max-w-2xl shadow-2xl animate-fade-in overflow-y-auto max-h-[90vh]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 bg-purple-500/10 blur-[60px] rounded-full pointer-events-none" />

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center">
            <GitCompare className="w-5 h-5 text-purple-400 mr-3" />
            <h3 className="text-lg font-bold font-mono text-white tracking-widest uppercase">Compare_Ideas</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg">
            <X size={20} />
          </button>
        </div>

        {!result ? (
          <div className="relative z-10 space-y-5">
            <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5">
              <p className="text-[11px] font-mono font-bold text-gray-500 tracking-widest mb-1">IDEA_A (Current)</p>
              <p className="text-[14px] font-mono text-white">{idea}</p>
            </div>

            <div>
              <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1 block mb-2">IDEA_B (Compare against)</label>
              <input
                type="text"
                value={ideaB}
                onChange={(e) => setIdeaB(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCompare()}
                placeholder="> e.g. Grocery delivery for seniors"
                className="w-full bg-[#050608] border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 font-mono text-[14px] focus:outline-none focus:border-purple-400/50"
              />
            </div>

            <button
              onClick={handleCompare}
              disabled={!ideaB.trim() || isLoading}
              className={`w-full py-3.5 rounded-xl font-mono font-bold tracking-widest flex items-center justify-center transition-all text-[13px] ${
                ideaB.trim() && !isLoading
                  ? 'bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                  : 'bg-white/5 border border-white/5 text-gray-600 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> ANALYZING_BOTH_VECTORS...</>
              ) : (
                <>RUN_COMPARISON <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </button>
          </div>
        ) : (
          <div className="relative z-10 space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              {[result.ideaA, result.ideaB].map((idea, i) => (
                <div key={i} className={`p-5 rounded-2xl border ${i === 0 ? 'border-neonGreen/20 bg-neonGreen/5' : 'border-purple-400/20 bg-purple-500/5'}`}>
                  <p className={`text-[11px] font-mono font-bold tracking-widest mb-2 ${i === 0 ? 'text-neonGreen' : 'text-purple-400'}`}>IDEA_{i === 0 ? 'A' : 'B'}</p>
                  <p className="text-[13px] font-mono text-white mb-4 font-bold">{idea.name}</p>
                  <div className="space-y-3">
                    {idea.pros.map((p, j) => (
                      <div key={j} className="flex items-start text-[12px] text-gray-300">
                        <CheckCircle className="w-3.5 h-3.5 text-neonGreen mr-2 mt-0.5 flex-shrink-0" />{p}
                      </div>
                    ))}
                    {idea.cons.map((c, j) => (
                      <div key={j} className="flex items-start text-[12px] text-gray-400">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />{c}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] font-mono text-gray-500"><span>FEASIBILITY</span><span className={i === 0 ? 'text-neonGreen' : 'text-purple-400'}>{idea.feasibility}</span></div>
                      <ScoreBar value={idea.feasibility} color={i === 0 ? '#00c49a' : '#818cf8'} />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-mono text-gray-500"><span>MARKET_POT</span><span className={i === 0 ? 'text-neonGreen' : 'text-purple-400'}>{idea.marketPotential}</span></div>
                      <ScoreBar value={idea.marketPotential} color={i === 0 ? '#00c49a' : '#818cf8'} />
                    </div>
                    <p className="text-[11px] font-mono text-amber-400 mt-2 bg-amber-500/5 px-3 py-1.5 rounded-lg border border-amber-500/10">
                      Difficulty: {idea.difficulty}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-white/[0.02] rounded-2xl border border-white/5">
              <div className="flex items-center mb-3">
                <TrendingUp className="w-4 h-4 text-neonGreen mr-2" />
                <span className="text-[11px] font-mono font-bold text-gray-400 tracking-widest uppercase">System Verdict</span>
              </div>
              <p className="text-[13px] text-gray-300 font-mono leading-relaxed">{result.verdict}</p>
            </div>

            <button onClick={() => setResult(null)} className="w-full py-2.5 rounded-xl border border-white/10 text-gray-500 hover:text-gray-300 font-mono text-[12px] tracking-widest transition-colors">
              ↩ RESET_COMPARISON
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompareModal;
