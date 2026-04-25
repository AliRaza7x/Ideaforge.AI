import { Terminal, Code2, Sparkles, Network } from 'lucide-react';

const About = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 mt-[-20px] md:mt-[-40px] animate-fade-in">
      <div className="max-w-4xl w-full bg-darkCard/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 md:p-16 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neonGreen/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="flex items-center space-x-5 mb-10">
           <div className="w-16 h-16 rounded-2xl bg-neonGreen/10 flex items-center justify-center border border-neonGreen/20 shadow-[0_0_20px_rgba(0,255,204,0.15)]">
             <Terminal className="w-8 h-8 text-neonGreen" />
           </div>
           <div>
             <h2 className="text-2xl md:text-3xl font-bold font-mono text-white tracking-widest uppercase mb-1">ABOUT_IDEAFORGE</h2>
             <p className="text-neonGreen font-mono text-[11px] md:text-[13px] tracking-widest font-bold">v2.0.0 // INTELLIGENCE_CORE</p>
           </div>
        </div>

        <div className="space-y-6 text-gray-300 leading-relaxed font-sans text-base md:text-lg">
          <p>
            Ideaforge is an advanced AI Product Studio designed to bridge the gap between raw ideation and technical execution. We believe that the hardest part of building a product isn't writing the code—it's establishing the architecture.
          </p>
          <p>
            By leveraging state-of-the-art large language models, Ideaforge takes a simple conceptual prompt and synthesizes a comprehensive product blueprint in seconds. This includes defining the target audience, establishing an execution roadmap, mapping out a viable monetization strategy, and scaffolding the initial MVP code.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 pt-8 border-t border-white/5">
            <div className="bg-[#050608]/50 p-6 rounded-2xl border border-white/5">
              <Sparkles className="w-6 h-6 text-neonGreen mb-4" />
              <h3 className="font-mono font-bold text-white mb-2 tracking-wide uppercase text-sm">Automated Ideation</h3>
              <p className="text-sm text-gray-400">Instantly generate complete product breakdowns from vague concepts.</p>
            </div>
            <div className="bg-[#050608]/50 p-6 rounded-2xl border border-white/5">
              <Code2 className="w-6 h-6 text-neonGreen mb-4" />
              <h3 className="font-mono font-bold text-white mb-2 tracking-wide uppercase text-sm">MVP Scaffolding</h3>
              <p className="text-sm text-gray-400">Get immediate access to foundational codebase structures.</p>
            </div>
            <div className="bg-[#050608]/50 p-6 rounded-2xl border border-white/5">
              <Network className="w-6 h-6 text-neonGreen mb-4" />
              <h3 className="font-mono font-bold text-white mb-2 tracking-wide uppercase text-sm">Continuous Integration</h3>
              <p className="text-sm text-gray-400">Maintain a continuous chat loop to refine and expand architectures.</p>
            </div>
            <div className="bg-[#050608]/50 p-6 rounded-2xl border border-white/5">
              <Terminal className="w-6 h-6 text-neonGreen mb-4" />
              <h3 className="font-mono font-bold text-white mb-2 tracking-wide uppercase text-sm">Export Capabilities</h3>
              <p className="text-sm text-gray-400">Download high-quality PDF reports and PRD documentation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
