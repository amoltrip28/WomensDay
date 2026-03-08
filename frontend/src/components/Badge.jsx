export default function Badge({ badge }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 
      hover:border-primary-500/30 hover:bg-primary-500/5 transition-all duration-300 group">
      <span className="text-base group-hover:scale-110 transition-transform">{badge.icon}</span>
      <div>
        <p className="text-xs font-semibold text-dark-200 group-hover:text-white transition-colors">
          {badge.name}
        </p>
        {badge.description && (
          <p className="text-[10px] text-dark-500">{badge.description}</p>
        )}
      </div>
    </div>
  );
}
