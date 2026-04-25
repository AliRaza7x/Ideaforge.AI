import { Code2, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const MVPBuilderCard = ({ data }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-darkCard/40 backdrop-blur-2xl border border-white/5 hover:border-neonGreen/40 rounded-3xl p-8 shadow-2xl transition-all duration-500 flex flex-col flex-1 group hover:shadow-[0_8px_40px_rgba(0,196,154,0.1)] hover:-translate-y-1">
      <div className="flex items-center mb-6 border-b border-white/5 pb-6">
        <div className="w-12 h-12 rounded-xl bg-neonGreen/10 flex items-center justify-center mr-5 border border-neonGreen/20 group-hover:bg-neonGreen/20 group-hover:border-neonGreen/50 group-hover:shadow-[0_0_20px_rgba(0,196,154,0.25)] transition-all duration-500">
          <Code2 className="w-6 h-6 text-neonGreen group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-bold font-mono uppercase tracking-widest text-white group-hover:text-neonGreen transition-colors duration-300">MVP Builder</h3>
      </div>

      <p className="text-gray-500 mb-5 text-[12px] font-mono tracking-widest flex items-center">
        <span className="text-neonGreen mr-2 opacity-70">/</span> {data.title}
      </p>

      <div className="relative flex-1 bg-[#050608] rounded-2xl border border-white/10 overflow-hidden flex flex-col group-hover:border-neonGreen/25 transition-colors duration-500">
        {/* IDE title bar */}
        <div className="flex justify-between items-center px-4 py-3 bg-[#0a0c10] border-b border-white/10">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors cursor-default" />
            <div className="w-3 h-3 rounded-full bg-amber-500/70 hover:bg-amber-500 transition-colors cursor-default" />
            <div className="w-3 h-3 rounded-full bg-neonGreen/50 hover:bg-neonGreen transition-colors cursor-default" />
            <span className="ml-4 text-[11px] text-gray-600 font-mono uppercase tracking-widest">{data.language}</span>
          </div>
          <button
            onClick={handleCopy}
            className="text-gray-600 hover:text-neonGreen transition-colors flex items-center p-1.5 rounded-lg hover:bg-white/5 gap-1.5 text-[11px] font-mono"
          >
            {copied
              ? <><CheckCircle2 className="w-3.5 h-3.5 text-neonGreen" /><span className="text-neonGreen">Copied!</span></>
              : <><Copy className="w-3.5 h-3.5" /><span>Copy</span></>
            }
          </button>
        </div>

        {/* Code area */}
        <div className="p-5 overflow-x-auto flex-1 custom-scrollbar">
          <pre className="text-[12.5px] font-mono text-gray-300 leading-[1.8]">
            <code>{data.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default MVPBuilderCard;
