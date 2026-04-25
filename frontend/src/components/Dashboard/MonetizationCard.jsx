import { DollarSign } from 'lucide-react';

const MonetizationCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-darkCard/40 backdrop-blur-2xl border border-white/5 hover:border-neonGreen/40 rounded-3xl p-8 shadow-2xl transition-all duration-500 group hover:shadow-[0_8px_40px_rgba(0,196,154,0.1)] hover:-translate-y-1">
      <div className="flex items-center mb-8 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-5 border border-neonGreen/20 group-hover:bg-neonGreen/20 group-hover:border-neonGreen/50 group-hover:shadow-[0_0_20px_rgba(0,196,154,0.25)] transition-all duration-500">
          <DollarSign className="w-6 h-6 text-neonGreen group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-bold font-mono uppercase tracking-widest text-white group-hover:text-neonGreen transition-colors duration-300">Monetization</h3>
      </div>

      <div className="space-y-3">
        {data.models.map((model, idx) => (
          <div
            key={idx}
            className="flex items-center p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-neonGreen/35 hover:bg-neonGreen/[0.04] transition-all duration-300 group/item cursor-default hover:translate-x-1"
            style={{ transitionDelay: `${idx * 40}ms` }}
          >
            <div className="w-9 h-9 rounded-lg bg-black/50 flex items-center justify-center mr-5 border border-white/10 flex-shrink-0 group-hover/item:border-neonGreen/40 group-hover/item:bg-neonGreen/10 transition-all duration-300">
              <span className="text-gray-500 font-mono text-[11px] font-bold group-hover/item:text-neonGreen transition-colors duration-300">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="text-gray-300 text-[14px] leading-relaxed group-hover/item:text-white transition-colors duration-300">{model}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonetizationCard;
