import { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Bot, User, Terminal } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ContinuousChat = ({ projectId }) => {
  const { history, updateProjectChat } = useAuth();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);
  
  const project = history.find(p => p.id === projectId);
  const chatLog = project?.chatLog || [];

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatLog, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !project) return;

    const userMessage = input;
    const userMsg = { role: 'user', content: userMessage };
    updateProjectChat(projectId, userMsg);
    setInput('');
    setIsTyping(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          idea: project.idea, 
          chatLog: project.chatLog || [], 
          newUserMessage: userMessage 
        }),
      });

      if (!response.ok) throw new Error('Chat failed');
      const data = await response.json();
      
      const aiMsg = { 
        role: 'assistant', 
        content: data.content 
      };
      updateProjectChat(projectId, aiMsg);
    } catch (err) {
      console.error(err);
      updateProjectChat(projectId, { 
        role: 'assistant', 
        content: "Error: Connection to Ideaforge core lost. Please check your backend." 
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="mt-8 bg-darkCard/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex flex-col h-[500px] shadow-2xl">
      <div className="bg-[#050608] px-6 py-4 border-b border-white/5 flex items-center justify-between shadow-sm z-10">
         <h4 className="font-mono text-[13px] font-bold tracking-widest uppercase text-neonGreen flex items-center">
           <Terminal className="w-4 h-4 mr-2" /> Continuous_Integration_Chat
         </h4>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-gradient-to-b from-transparent to-[#050608]/50">
        <div className="flex items-start mb-6 group">
          <div className="w-8 h-8 rounded-lg bg-neonGreen/10 flex items-center justify-center mr-4 mt-1 border border-neonGreen/20 shadow-[0_0_10px_rgba(0,255,204,0.1)]">
            <Bot size={16} className="text-neonGreen" />
          </div>
          <div className="bg-[#0b0c10] border border-white/5 px-5 py-4 rounded-2xl rounded-tl-sm text-[13px] text-gray-300 font-mono shadow-md leading-relaxed">
            Product architecture compiled successfully. You can ask me to expand on any feature, rewrite the tech stack, or pivot the monetization strategy.
          </div>
        </div>

        {chatLog.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} group`}>
            {msg.role !== 'user' && (
              <div className="w-8 h-8 rounded-lg bg-neonGreen/10 flex items-center justify-center mr-4 mt-1 border border-neonGreen/20 flex-shrink-0 shadow-[0_0_10px_rgba(0,255,204,0.1)]">
                <Bot size={16} className="text-neonGreen" />
              </div>
            )}
            
            <div className={`px-5 py-4 rounded-2xl text-[13px] font-mono shadow-md max-w-[80%] leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-neonGreen/10 border border-neonGreen/20 text-neonGreen rounded-tr-sm' 
                  : 'bg-[#0b0c10] border border-white/5 text-gray-300 rounded-tl-sm'
              }`}
            >
              {msg.content}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ml-4 mt-1 border border-white/10 flex-shrink-0">
                <User size={16} className="text-gray-400" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
           <div className="flex items-start">
             <div className="w-8 h-8 rounded-lg bg-neonGreen/10 flex items-center justify-center mr-4 mt-1 border border-neonGreen/20">
                <Bot size={16} className="text-neonGreen animate-pulse" />
             </div>
             <div className="bg-[#0b0c10] border border-white/5 px-5 py-4 rounded-2xl rounded-tl-sm flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-neonGreen rounded-full animate-bounce shadow-[0_0_5px_rgba(0,255,204,0.5)]"></div>
                <div className="w-1.5 h-1.5 bg-neonGreen rounded-full animate-bounce shadow-[0_0_5px_rgba(0,255,204,0.5)]" style={{animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 bg-neonGreen rounded-full animate-bounce shadow-[0_0_5px_rgba(0,255,204,0.5)]" style={{animationDelay: '300ms'}}></div>
             </div>
           </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-5 bg-[#050608] border-t border-white/5 z-10">
        <form onSubmit={handleSend} className="relative flex items-center bg-white/5 border border-white/10 rounded-xl p-1 focus-within:border-neonGreen/50 focus-within:bg-white/10 transition-all shadow-inner">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="> Input override command..."
            className="flex-1 bg-transparent border-none text-white placeholder-gray-600 px-4 py-2.5 focus:outline-none font-mono text-[13px] tracking-wide"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className={`p-2.5 rounded-lg flex items-center justify-center transition-all ${
              input.trim() && !isTyping ? 'bg-neonGreen/20 text-neonGreen hover:bg-neonGreen/30 border border-neonGreen/50 shadow-[0_0_10px_rgba(0,255,204,0.2)]' : 'text-gray-600 border border-transparent cursor-not-allowed'
            }`}
          >
            <SendHorizontal size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContinuousChat;
