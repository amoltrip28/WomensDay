import { Link } from 'react-router-dom';

export default function LegendSelector({ women, selectedId }) {
  return (
    <div className="space-y-2" id="legend-selector">
      {women.map((woman) => (
        <Link
          key={woman._id}
          to={`/chat/${woman._id}`}
          id={`legend-${woman._id}`}
          className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group ${
            selectedId === woman._id
              ? 'bg-primary-500/20 border border-primary-500/30'
              : 'hover:bg-white/5 border border-transparent'
          }`}
        >
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white/10 group-hover:ring-primary-500/40 transition-all">
            <img
              src={woman.portrait}
              alt={woman.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(woman.name)}&background=ec4899&color=fff&size=80`;
              }}
            />
          </div>
          <div className="min-w-0">
            <p className={`text-sm font-semibold truncate ${
              selectedId === woman._id ? 'text-primary-300' : 'text-dark-200 group-hover:text-white'
            }`}>
              {woman.name}
            </p>
            <p className="text-xs text-dark-400 truncate">{woman.profession}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
