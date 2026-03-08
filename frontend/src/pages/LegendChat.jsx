import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAllWomen, getWomanById, sendMessage } from '../services/api';
import ChatInterface from '../components/ChatInterface';
import LegendSelector from '../components/LegendSelector';

export default function LegendChat() {
  const { id } = useParams();
  const [women, setWomen] = useState([]);
  const [currentWoman, setCurrentWoman] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    getAllWomen().then((res) => setWomen(res.data || [])).catch(console.error);
  }, []);

  useEffect(() => {
    if (id) {
      getWomanById(id)
        .then((res) => {
          setCurrentWoman(res.data);
          setMessages([]);
          setSessionId(null);
        })
        .catch(console.error);
    }
  }, [id]);

  const handleSendMessage = async (message) => {
    setMessages((prev) => [...prev, { role: 'user', content: message }]);
    setIsLoading(true);

    try {
      const chatHistory = messages.map((m) => ({ role: m.role, content: m.content }));
      const res = await sendMessage(id, message, chatHistory, sessionId);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res.data.response },
      ]);
      if (res.data.sessionId) setSessionId(res.data.sessionId);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'I apologize, but I am unable to respond right now. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-16 h-screen flex" id="chat-page">
      {/* Mobile sidebar toggle */}
      <button
        id="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-20 left-4 z-40 p-2 rounded-lg glass-card"
      >
        <svg className="w-5 h-5 text-dark-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-30 w-72 pt-16 md:pt-0
        border-r border-white/10 bg-dark-950/95 md:bg-transparent backdrop-blur-xl
        transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-4 border-b border-white/10">
          <h3 className="font-display font-semibold text-dark-200 text-sm mb-1">Historical Legends</h3>
          <p className="text-xs text-dark-500">Select a figure to chat with</p>
        </div>
        <div className="p-3 overflow-y-auto" style={{ height: 'calc(100vh - 8rem)' }}>
          <LegendSelector women={women} selectedId={id} />
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {currentWoman ? (
          <ChatInterface
            woman={currentWoman}
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center animate-fade-in">
              <div className="text-6xl mb-4 animate-float">💬</div>
              <h2 className="text-xl font-display font-semibold text-dark-200 mb-2">
                Select a Legend
              </h2>
              <p className="text-sm text-dark-400">
                Choose a historical figure from the sidebar to begin chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
