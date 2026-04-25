import { useState } from 'react';
import { Presentation, X, Loader2, Copy, CheckCircle2 } from 'lucide-react';

const PitchModal = ({ idea, productData, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [pitch, setPitch] = useState(null);
  const [copied, setCopied] = useState(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/pitch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, productData }),
      });
      const data = await res.json();
      setPitch(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const sections = pitch
    ? [
        { key: 'elevator', label: 'ELEVATOR_PITCH', content: pitch.elevatorPitch, color: 'neonGreen' },
        { key: 'problem', label: 'PROBLEM_STATEMENT', content: pitch.problemStatement, color: 'amber' },
        { key: 'solution', label: 'SOLUTION', content: pitch.solution, color: 'sky' },
        { key: 'market', label: 'MARKET_OPPORTUNITY', content: pitch.marketOpportunity, color: 'purple' },
        { key: 'traction', label: 'TRACTION_PLAN', content: pitch.traction, color: 'neonGreen' },
        { key: 'ask', label: 'THE_ASK', content: pitch.askLine, color: 'amber' },
      ]
    : [];

  const colorMap = {
    neonGreen: 'border-neonGreen/20 text-neonGreen bg-neonGreen/5',
    amber: 'border-amber-400/20 text-amber-400 bg-amber-400/5',
    sky: 'border-sky-400/20 text-sky-400 bg-sky-400/5',
    purple: 'border-purple-400/20 text-purple-400 bg-purple-400/5',
  };

  const copyAll = () => {
    if (!pitch) return;
    const full = `NEXUS AI — STARTUP PITCH\n\n🎯 ${idea}\n\n` +
      sections.map(s => `## ${s.label}\n${s.content}`).join('\n\n');
    navigator.clipboard.writeText(full);
    setCopied('all');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#0e1014] border border-white/10 rounded-3xl p-8 w-full max-w-2xl shadow-2xl animate-fade-in overflow-y-auto max-h-[90vh]">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/5 blur-[80px] rounded-full pointer-events-none" />

        <div className="flex items-center justify-between mb-2 relative z-10">
          <div className="flex items-center">
            <Presentation className="w-5 h-5 text-amber-400 mr-3" />
            <h3 className="text-lg font-bold font-mono text-white tracking-widest uppercase">Startup_Pitch</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg">
            <X size={20} />
          </button>
        </div>
        <p className="text-[13px] text-gray-500 font-mono mb-8 relative z-10">
          <span className="text-amber-400 mr-2">&#x2192;</span>{idea}
        </p>

        {!pitch ? (
          <div className="relative z-10">
            <div className="p-6 bg-amber-400/5 border border-amber-400/20 rounded-2xl mb-6 text-center">
              <Presentation className="w-10 h-10 text-amber-400 mx-auto mb-3 opacity-60" />
              <p className="text-[13px] text-gray-400 font-mono">Generate a full investor-ready pitch deck narrative based on your product architecture.</p>
            </div>
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full py-3.5 bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 rounded-xl text-amber-300 font-bold font-mono tracking-widest flex items-center justify-center transition-all text-[13px]"
            >
              {isLoading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> GENERATING_PITCH_DECK...</>
              ) : (
                <>GENERATE_PITCH_DECK</>
              )}
            </button>
          </div>
        ) : (
          <div className="relative z-10 space-y-4 animate-fade-in">
            <button onClick={copyAll} className="w-full py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white font-mono text-[12px] tracking-widest transition-colors flex items-center justify-center mb-2">
              {copied === 'all' ? <CheckCircle2 className="w-4 h-4 mr-2 text-neonGreen" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied === 'all' ? 'COPIED_TO_CLIPBOARD' : 'COPY_FULL_PITCH'}
            </button>

            {sections.map((s) => (
              <div key={s.key} className={`p-5 rounded-2xl border ${colorMap[s.color]}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-mono font-bold tracking-widest`}>{s.label}</span>
                  <button onClick={() => handleCopy(s.key, s.content)} className="text-gray-600 hover:text-gray-400 transition-colors">
                    {copied === s.key ? <CheckCircle2 className="w-3.5 h-3.5 text-neonGreen" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[13px] text-gray-300 font-mono leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PitchModal;
