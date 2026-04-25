import { Network, Server } from 'lucide-react';

const ExecutionPlanCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="bg-darkCard/40 backdrop-blur-2xl border border-white/5 hover:border-neonGreen/40 rounded-3xl p-8 shadow-2xl transition-all duration-500 group hover:shadow-[0_8px_40px_rgba(0,196,154,0.1)] hover:-translate-y-1">
      <div className="flex items-center mb-8 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-5 border border-neonGreen/20 group-hover:bg-neonGreen/20 group-hover:border-neonGreen/50 group-hover:shadow-[0_0_20px_rgba(0,196,154,0.25)] transition-all duration-500">
          <Network className="w-6 h-6 text-neonGreen group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-bold font-mono uppercase tracking-widest text-white group-hover:text-neonGreen transition-colors duration-300">Execution Plan</h3>
      </div>

      <div className="space-y-10">
        <div>
          <h4 className="text-[11px] font-bold font-mono text-gray-500 mb-6 uppercase tracking-widest pl-1">System Roadmap</h4>
          <div className="relative space-y-0 before:absolute before:left-5 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-neonGreen/25 before:to-transparent">
            {data.roadmap.map((step, idx) => (
              <div
                key={idx}
                className="relative flex items-start pb-8 last:pb-0 group/step"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="w-10 h-10 rounded-full border border-neonGreen/20 bg-darkBg flex items-center justify-center z-10 flex-shrink-0 mt-0.5 group-hover/step:border-neonGreen group-hover/step:shadow-[0_0_12px_rgba(0,196,154,0.4)] transition-all duration-300">
                  <div className="w-2 h-2 bg-neonGreen/50 rounded-full group-hover/step:bg-neonGreen group-hover/step:shadow-[0_0_8px_rgba(0,196,154,0.8)] transition-all duration-300" />
                </div>
                <div className="ml-5 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-neonGreen/20 hover:bg-neonGreen/[0.03] transition-all duration-300 flex-1">
                  <h5 className="font-bold text-white mb-1.5 font-mono text-[13px] tracking-wide">{step.phase}</h5>
                  <span className="inline-block text-neonGreen font-mono text-[10px] font-bold mb-2.5 bg-neonGreen/10 px-2.5 py-1 rounded-md border border-neonGreen/20 uppercase tracking-wider">{step.duration}</span>
                  <p className="text-gray-400 text-[13px] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5">
          <h4 className="flex items-center text-[11px] font-bold font-mono text-gray-500 mb-4 uppercase tracking-widest">
            <Server className="w-3.5 h-3.5 mr-2" /> Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {data.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-black/40 border border-white/10 rounded-xl text-[12px] font-mono font-medium text-gray-400 hover:border-neonGreen/40 hover:text-neonGreen hover:bg-neonGreen/5 transition-all duration-300 cursor-default shadow-inner"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutionPlanCard;
