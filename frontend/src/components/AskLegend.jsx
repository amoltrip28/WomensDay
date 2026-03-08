import { useState, useRef, useEffect } from 'react';
import { askLegend } from '../services/api';

export default function AskLegend() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const [sources, setSources] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const answerRef = useRef(null);

  useEffect(() => {
    if (answer) {
      answerRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [answer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setAnswer(null);
    setSources([]);

    try {
      const res = await askLegend(question.trim());
      setAnswer(res.data.response);
      setSources(res.data.sourceLegends || []);
      setHistory((prev) => [
        { question: question.trim(), answer: res.data.response, sources: res.data.sourceLegends || [] },
        ...prev,
      ]);
    } catch (err) {
      setAnswer('I apologize, but I am unable to answer that question right now. Please try again later.');
    } finally {
      setIsLoading(false);
      setQuestion('');
    }
  };

  const suggestions = [
    'How did women contribute to science?',
    'Who fought for women\'s rights in India?',
    'What obstacles did women pioneers face?',
    'How did women change the field of computing?',
  ];

  return (
    <section className="py-16 px-4" id="ask-legend">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-400 text-xs font-semibold mb-4 border border-accent-500/20">
            ✨ Cross-Persona Knowledge
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            Ask a <span className="gradient-text-gold">Legend</span>
          </h2>
          <p className="text-dark-400 max-w-lg mx-auto">
            Ask a question about women's history and get answers drawing from the knowledge of all our legendary figures.
          </p>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="glass-card p-2 flex gap-2">
            <input
              id="ask-legend-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about women's contributions to history..."
              className="flex-1 px-4 py-3 bg-transparent text-white placeholder-dark-400 
                focus:outline-none text-sm"
              disabled={isLoading}
            />
            <button
              id="ask-legend-btn"
              type="submit"
              disabled={!question.trim() || isLoading}
              className="btn-primary px-6 py-3 text-sm disabled:opacity-50 disabled:hover:scale-100
                whitespace-nowrap"
              style={{ backgroundImage: 'var(--gradient-gold)' }}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Thinking...
                </span>
              ) : (
                'Ask'
              )}
            </button>
          </div>
        </form>

        {/* Suggestions */}
        {!answer && !isLoading && history.length === 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQuestion(s)}
                className="px-4 py-2 rounded-full text-xs text-dark-300 border border-white/10 
                  hover:bg-white/5 hover:text-white hover:border-accent-500/30 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="glass-card p-8 text-center animate-fade-in">
            <div className="typing-indicator mb-3">
              <span /><span /><span />
            </div>
            <p className="text-sm text-dark-400">Consulting the legends...</p>
          </div>
        )}

        {/* Answer */}
        {answer && !isLoading && (
          <div ref={answerRef} className="glass-card p-6 animate-slide-up border-accent-500/20">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">📜</span>
              <h4 className="font-semibold text-accent-300 text-sm">From the Legends</h4>
            </div>
            <p className="text-dark-200 leading-relaxed text-sm whitespace-pre-wrap">{answer}</p>
            {sources.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-xs text-dark-500 mb-2">Sources:</p>
                <div className="flex flex-wrap gap-2">
                  {sources.map((s) => (
                    <span key={s._id} className="text-xs px-2 py-1 rounded-full bg-primary-500/10 text-primary-300 border border-primary-500/20">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* History */}
        {history.length > 1 && (
          <div className="mt-8 space-y-4">
            <h4 className="text-sm text-dark-400 font-semibold">Previous Questions</h4>
            {history.slice(1).map((item, i) => (
              <details key={i} className="glass-card p-4 group">
                <summary className="text-sm text-dark-200 cursor-pointer hover:text-white transition-colors">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm text-dark-300 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
