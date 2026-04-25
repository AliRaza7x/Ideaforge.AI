import { Target, Users, Lightbulb } from 'lucide-react';

const ProductBreakdownCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-darkCard/40 backdrop-blur-2xl border border-white/5 hover:border-neonGreen/40 rounded-3xl p-8 shadow-2xl transition-all duration-500 group hover:shadow-[0_8px_40px_rgba(0,196,154,0.1)] hover:-translate-y-1">
      <div className="flex items-center mb-8 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-5 border border-neonGreen/20 group-hover:bg-neonGreen/20 group-hover:border-neonGreen/50 group-hover:shadow-[0_0_20px_rgba(0,196,154,0.25)] transition-all duration-500">
          <Target className="w-6 h-6 text-neonGreen group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-bold font-mono uppercase tracking-widest text-white group-hover:text-neonGreen transition-colors duration-300">Product Breakdown</h3>
      </div>

      <div className="space-y-6">
        <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:bg-neonGreen/[0.03] hover:border-neonGreen/20 transition-all duration-300">
          <h4 className="flex items-center text-[11px] font-bold font-mono text-neonGreen mb-3 uppercase tracking-widest">
            <Users className="w-3.5 h-3.5 mr-2 opacity-80" /> Target Audience
          </h4>
          <p className="text-gray-300 leading-relaxed text-[14px]">{data.targetAudience}</p>
        </div>

        <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:bg-neonGreen/[0.03] hover:border-neonGreen/20 transition-all duration-300">
          <h4 className="flex items-center text-[11px] font-bold font-mono text-neonGreen mb-3 uppercase tracking-widest">
            <Lightbulb className="w-3.5 h-3.5 mr-2 opacity-80" /> Unique Value
          </h4>
          <p className="text-gray-300 leading-relaxed text-[14px]">{data.uniqueValue}</p>
        </div>

        <div className="pt-2">
          <h4 className="text-[11px] font-bold font-mono text-gray-500 mb-4 uppercase tracking-widest pl-1">Core Features</h4>
          <ul className="space-y-2.5">
            {data.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start bg-white/[0.02] p-4 rounded-xl border border-white/5 hover:border-neonGreen/25 hover:bg-neonGreen/[0.03] transition-all duration-300 cursor-default group/item"
                style={{ transitionDelay: `${idx * 30}ms` }}
              >
                <span className="text-neonGreen text-[11px] font-mono font-bold mr-4 mt-0.5 opacity-60 group-hover/item:opacity-100 transition-opacity">
                  [{String(idx + 1).padStart(2, '0')}]
                </span>
                <span className="text-gray-300 leading-relaxed text-[14px] group-hover/item:text-white transition-colors">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductBreakdownCard;
