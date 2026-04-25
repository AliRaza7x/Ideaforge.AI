const IdeaScore = ({ score }) => {
  if (!score) return null;

  const metrics = [
    { label: 'FEASIBILITY', value: score.feasibility, color: '#00c49a' },
    { label: 'COMPLEXITY', value: score.complexity, color: '#f59e0b' },
    { label: 'MONETIZATION', value: score.monetization, color: '#818cf8' },
  ];

  return (
    <div className="bg-darkCard/40 backdrop-blur-2xl border border-white/5 hover:border-neonGreen/30 rounded-3xl p-8 shadow-2xl transition-all duration-500 group">
      <div className="flex items-center mb-8 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-5 border border-neonGreen/20 shadow-[0_0_15px_rgba(0,196,154,0.1)] group-hover:shadow-[0_0_20px_rgba(0,196,154,0.2)] transition-shadow">
          {/* CPU icon */}
          <svg className="w-6 h-6 text-neonGreen" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="2"/>
            <rect x="9" y="9" width="6" height="6" strokeWidth="2"/>
            <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <h3 className="text-xl font-bold font-mono uppercase tracking-widest text-white">Idea_Score</h3>
      </div>

      <div className="space-y-6">
        {metrics.map((m) => (
          <div key={m.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[11px] font-mono font-bold text-gray-400 tracking-widest">{m.label}</span>
              <span className="text-[13px] font-mono font-bold" style={{ color: m.color }}>{m.value}<span className="text-gray-600">/100</span></span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${m.value}%`, background: `linear-gradient(90deg, ${m.color}80, ${m.color})`, boxShadow: `0 0 8px ${m.color}60` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white/[0.02] rounded-2xl border border-white/5">
        <p className="text-[13px] text-gray-400 leading-relaxed font-mono">
          <span className="text-neonGreen mr-2 font-bold">&#x2192;</span>
          {score.summary}
        </p>
      </div>
    </div>
  );
};

export default IdeaScore;
