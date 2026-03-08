import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllWomen, getFeaturedWoman } from '../services/api';
import AskLegend from '../components/AskLegend';
import Badge from '../components/Badge';

export default function Home() {
  const [women, setWomen] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [womenRes, featuredRes] = await Promise.all([
          getAllWomen(),
          getFeaturedWoman(),
        ]);
        setWomen(womenRes.data || []);
        setFeatured(featuredRes.data || null);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="pt-16" id="home-page">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-400 text-sm font-semibold mb-6 border border-primary-500/20 animate-fade-in">
            🌟 International Women's Day Special
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 animate-slide-up leading-tight">
            Chat With{' '}
            <span className="gradient-text">Legends</span>
            <br />
            Who Changed{' '}
            <span className="gradient-text-gold">History</span>
          </h1>

          <p className="text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-10 animate-slide-up leading-relaxed"
            style={{ animationDelay: '0.1s' }}>
            Step into the past and have AI-powered conversations with extraordinary women 
            who shaped our world. Discover their stories, struggles, and triumphs.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <a href="#legends" className="btn-primary text-base py-3.5 px-8">
              Meet the Legends ✨
            </a>
            <a href="#ask-legend" className="btn-secondary text-base py-3.5 px-8">
              Ask a Legend 💬
            </a>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {[
              { value: '5+', label: 'Historical Figures' },
              { value: '50+', label: 'Knowledge Entries' },
              { value: '∞', label: 'Questions to Ask' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-dark-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Featured Legend */}
      {featured && (
        <section className="px-4 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-400 text-xs font-semibold mb-6 border border-accent-500/20">
              ⭐ Today's Featured Legend
            </div>
            <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-6 border-accent-500/20 hover:border-accent-500/40 transition-all">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-accent-500/30">
                <img
                  src={featured.portrait}
                  alt={featured.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(featured.name)}&background=ca8a04&color=fff&size=160`;
                  }}
                />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-display font-bold text-white mb-1">{featured.name}</h3>
                <p className="text-sm text-accent-400 font-medium mb-3">{featured.profession} • {featured.birthYear}–{featured.deathYear || 'Present'}</p>
                <p className="text-dark-300 text-sm leading-relaxed mb-4">{featured.summary}</p>
                {featured.badges && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featured.badges.map((b, i) => <Badge key={i} badge={b} />)}
                  </div>
                )}
                <div className="flex gap-3">
                  <Link to={`/chat/${featured._id}`} className="btn-primary text-sm py-2.5 px-5"
                    style={{ backgroundImage: 'var(--gradient-gold)' }}>
                    Chat with {featured.name.split(' ')[0]} 💬
                  </Link>
                  <Link to={`/profile/${featured._id}`} className="btn-secondary text-sm py-2.5 px-5">
                    View Profile →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Legends Grid */}
      <section className="px-4 py-16" id="legends">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
              Meet the <span className="gradient-text">Legends</span>
            </h2>
            <p className="text-dark-400 max-w-lg mx-auto">
              Choose a historical figure and start an AI-powered conversation about their life and legacy.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="typing-indicator">
                <span /><span /><span />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {women.map((woman, index) => (
                <div
                  key={woman._id}
                  className="glass-card overflow-hidden group hover:scale-[1.02] hover:shadow-xl
                    hover:shadow-primary-500/10 transition-all duration-500 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Portrait */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={woman.portrait}
                      alt={woman.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman.name)}&background=ec4899&color=fff&size=400&font-size=0.33`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="font-display text-xl font-bold text-white">{woman.name}</h3>
                      <p className="text-xs text-primary-300 font-medium">{woman.profession}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <p className="text-sm text-dark-300 leading-relaxed mb-4 line-clamp-3">
                      {woman.summary}
                    </p>

                    {woman.badges && woman.badges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {woman.badges.map((b, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-dark-400 border border-white/10">
                            {b.icon} {b.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Link
                        to={`/chat/${woman._id}`}
                        id={`chat-btn-${woman._id}`}
                        className="btn-primary flex-1 text-center text-sm py-2.5"
                      >
                        Chat 💬
                      </Link>
                      <Link
                        to={`/profile/${woman._id}`}
                        className="btn-secondary flex-1 text-center text-sm py-2.5"
                      >
                        Profile →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ask a Legend */}
      <AskLegend />

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-8 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-xl">✨</span>
            <span className="font-display text-lg font-bold gradient-text">HerStory AI</span>
          </div>
          <p className="text-sm text-dark-500">
            Celebrating the extraordinary women who changed our world. Built with ❤️ for International Women's Day.
          </p>
          <p className="text-xs text-dark-600 mt-2">
            Powered by AI • Not a substitute for historical research
          </p>
        </div>
      </footer>
    </div>
  );
}
