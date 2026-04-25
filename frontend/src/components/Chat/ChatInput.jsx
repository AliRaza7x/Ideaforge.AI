import { useState, useRef, useEffect } from 'react';
import { Terminal } from 'lucide-react';

const ChatInput = ({ onSend, disabled, placeholder = "> Message system..." }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
      if (textareaRef.current) {
         textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="relative flex items-end bg-darkCard/60 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl transition-all focus-within:border-neonGreen/50 focus-within:bg-darkCard/80 group"
    >
      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full max-h-[200px] bg-transparent text-textMain placeholder-textMuted/50 p-3 md:p-4 resize-none outline-none overflow-y-auto custom-scrollbar text-base md:text-lg font-mono tracking-wide"
        rows="1"
        disabled={disabled}
      />
      <button
        type="submit"
        disabled={!input.trim() || disabled}
        className={`p-3 md:p-4 rounded-xl ml-2 mb-1 flex items-center justify-center transition-all duration-300
          ${input.trim() && !disabled 
            ? 'bg-neonGreen/20 text-neonGreen border border-neonGreen/50 hover:bg-neonGreen/30 shadow-[0_0_15px_rgba(0,196,154,0.3)]' 
            : 'bg-white/5 text-gray-600 border border-transparent cursor-not-allowed'
          }`}
      >
        <Terminal size={18} className="md:w-5 md:h-5" />
      </button>
    </form>
  );
};

export default ChatInput;
