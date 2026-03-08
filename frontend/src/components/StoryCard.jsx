export default function StoryCard({ title, description, year, type = 'achievement' }) {
  const icons = {
    achievement: '🏆',
    challenge: '💪',
    quote: '💬',
  };

  const borderColors = {
    achievement: 'hover:border-accent-500/30',
    challenge: 'hover:border-primary-500/30',
    quote: 'hover:border-purple-500/30',
  };

  return (
    <div
      className={`glass-card p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg
        ${borderColors[type]} group`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0 mt-0.5">{icons[type]}</span>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-sm text-dark-100 group-hover:text-white transition-colors truncate">
              {title}
            </h4>
            {year && (
              <span className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full bg-white/5 text-dark-400 border border-white/10">
                {year}
              </span>
            )}
          </div>
          <p className="text-sm text-dark-300 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
