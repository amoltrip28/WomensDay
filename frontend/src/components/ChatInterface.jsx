import { useState, useRef, useEffect } from 'react';

export default function ChatInterface({ woman, onSendMessage, messages, isLoading }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  return (
    <div className="flex flex-col h-full" id="chat-interface">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary-500/30">
          <img
            src={woman?.portrait}
            alt={woman?.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman?.name || 'AI')}&background=ec4899&color=fff&size=80`;
            }}
          />
        </div>
        <div>
          <h2 className="font-semibold text-white">{woman?.name || 'Select a Legend'}</h2>
          <p className="text-xs text-primary-400">{woman?.profession}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-dark-400">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-lg font-display font-semibold text-dark-200 mb-2">
              Start a Conversation
            </h3>
            <p className="text-sm text-dark-400 max-w-md">
              Ask {woman?.name || 'a legend'} about their life, achievements, challenges, or any topic.
              The AI will respond as the historical figure.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {[
                'Tell me about your greatest achievement',
                'What challenges did you face?',
                'What advice would you give young women today?',
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => { setInput(suggestion); inputRef.current?.focus(); }}
                  className="px-3 py-1.5 rounded-full text-xs text-dark-300 border border-white/10 
                    hover:bg-white/5 hover:text-white hover:border-primary-500/30 transition-all"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex-shrink-0 mt-1">
                <img
                  src={woman?.portrait}
                  alt={woman?.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman?.name || 'AI')}&background=ec4899&color=fff&size=64`;
                  }}
                />
              </div>
            )}
            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-slide-up">
            <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex-shrink-0 mt-1">
              <img
                src={woman?.portrait}
                alt={woman?.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman?.name || 'AI')}&background=ec4899&color=fff&size=64`;
                }}
              />
            </div>
            <div className="chat-bubble-ai">
              <div className="typing-indicator py-1">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="px-6 py-4 border-t border-white/10">
        <div className="flex gap-3">
          <input
            ref={inputRef}
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${woman?.name || 'a legend'} anything...`}
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-xl bg-dark-800/60 border border-white/10 text-white 
              placeholder-dark-400 focus:outline-none focus:border-primary-500/50 focus:ring-1 
              focus:ring-primary-500/20 transition-all text-sm disabled:opacity-50"
          />
          <button
            id="chat-send-btn"
            type="submit"
            disabled={!input.trim() || isLoading}
            className="btn-primary px-5 py-3 disabled:opacity-50 disabled:hover:scale-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
