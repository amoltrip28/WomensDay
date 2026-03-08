import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getWomanById } from '../services/api';
import Timeline from '../components/Timeline';
import StoryCard from '../components/StoryCard';
import Badge from '../components/Badge';

export default function LegendProfile() {
  const { id } = useParams();
  const [woman, setWoman] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('timeline');

  useEffect(() => {
    getWomanById(id)
      .then((res) => setWoman(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="typing-indicator">
          <span /><span /><span />
        </div>
      </div>
    );
  }

  if (!woman) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😔</p>
          <h2 className="text-xl font-display font-semibold text-dark-200 mb-2">Legend Not Found</h2>
          <Link to="/" className="btn-primary mt-4 inline-block">Go Home</Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'timeline', label: 'Timeline', icon: '📅' },
    { id: 'achievements', label: 'Achievements', icon: '🏆' },
    { id: 'challenges', label: 'Challenges', icon: '💪' },
    { id: 'quotes', label: 'Quotes', icon: '💬' },
  ];

  return (
    <div className="pt-16 min-h-screen" id="profile-page">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto px-4 py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Portrait */}
            <div className="relative">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden ring-4 ring-primary-500/30 shadow-2xl shadow-primary-500/10">
                <img
                  src={woman.portrait}
                  alt={woman.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman.name)}&background=ec4899&color=fff&size=200`;
                  }}
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ background: 'var(--gradient-primary)' }}>
                ✨
              </div>
            </div>

            {/* Info */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2 animate-slide-up">
                {woman.name}
              </h1>
              <p className="text-primary-400 font-medium mb-1">{woman.profession}</p>
              <p className="text-sm text-dark-400 mb-4">
                {woman.birthYear} – {woman.deathYear || 'Present'}
              </p>
              <p className="text-dark-300 leading-relaxed max-w-2xl mb-6 text-sm">
                {woman.summary}
              </p>

              {/* Badges */}
              {woman.badges && woman.badges.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                  {woman.badges.map((b, i) => <Badge key={i} badge={b} />)}
                </div>
              )}

              <Link
                to={`/chat/${woman._id}`}
                className="btn-primary inline-flex items-center gap-2 text-sm"
              >
                Chat with {woman.name.split(' ')[0]} 💬
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-primary-500/20 border border-primary-500/30 text-primary-300'
                  : 'border border-white/10 text-dark-400 hover:bg-white/5 hover:text-dark-200'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in" key={activeTab}>
          {activeTab === 'timeline' && (
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-6">
                Life Timeline
              </h3>
              <Timeline events={woman.timeline} />
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-6">
                Achievements & Discoveries
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {woman.achievements?.map((a, i) => (
                  <StoryCard
                    key={i}
                    title={a.title}
                    description={a.description}
                    year={a.year}
                    type="achievement"
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'challenges' && (
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-6">
                Challenges Overcome
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {woman.challenges?.map((c, i) => (
                  <StoryCard
                    key={i}
                    title={c.title}
                    description={c.description}
                    type="challenge"
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quotes' && (
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-6">
                Notable Quotes
              </h3>
              <div className="space-y-4">
                {woman.quotes?.map((q, i) => (
                  <div key={i} className="glass-card p-6 border-l-4 border-primary-500/50 animate-slide-up"
                    style={{ animationDelay: `${i * 0.1}s` }}>
                    <p className="text-dark-200 italic leading-relaxed text-sm">"{q}"</p>
                    <p className="text-xs text-primary-400 mt-3 font-medium">— {woman.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
