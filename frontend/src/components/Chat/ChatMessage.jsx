import { User, Bot } from 'lucide-react';

const ChatMessage = ({ role, content }) => {
  const isAI = role === 'assistant';

  return (
    <div className={`flex w-full ${isAI ? 'justify-start' : 'justify-end'} mb-6 group`}>
      {isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accentBlue flex items-center justify-center mr-4 mt-1">
          <Bot size={18} className="text-white" />
        </div>
      )}
      
      <div 
        className={`relative max-w-[85%] md:max-w-[75%] px-5 py-3.5 text-[15px] leading-relaxed shadow-sm
          ${isAI 
            ? 'bg-darkCard text-textMain rounded-2xl rounded-tl-sm border border-gray-800/60' 
            : 'bg-accentBlue text-white rounded-2xl rounded-tr-sm'
          }`}
      >
        {content}
      </div>

      {!isAI && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center ml-4 mt-1">
          <User size={18} className="text-white" />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
