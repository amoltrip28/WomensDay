import { useState } from 'react';

export default function Timeline({ events }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!events || events.length === 0) return null;

  return (
    <div className="relative" id="timeline">
      {/* Gradient connector line */}
      <div className="timeline-connector" />

      <div className="space-y-0">
        {events.map((event, index) => (
          <div
            key={index}
            className="relative flex gap-4 group cursor-pointer"
            onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
          >
            {/* Timeline dot */}
            <div className="relative z-10 flex-shrink-0 mt-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
                expandedIndex === index
                  ? 'border-primary-400 bg-primary-500/20 text-primary-300 scale-110'
                  : 'border-dark-600 bg-dark-800 text-dark-300 group-hover:border-primary-500/50 group-hover:bg-dark-700'
              }`}>
                {event.year}
              </div>
            </div>

            {/* Content */}
            <div className={`flex-1 pb-8 pt-3 transition-all duration-300`}>
              <div className={`glass-card p-4 transition-all duration-300 ${
                expandedIndex === index
                  ? 'border-primary-500/30 bg-primary-500/5'
                  : 'group-hover:border-white/20'
              }`}>
                <h4 className={`font-semibold text-sm mb-1 transition-colors ${
                  expandedIndex === index ? 'text-primary-300' : 'text-dark-100 group-hover:text-white'
                }`}>
                  {event.title}
                </h4>
                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedIndex === index
                    ? 'max-h-40 opacity-100 mt-2'
                    : 'max-h-0 opacity-0'
                }`}>
                  <p className="text-sm text-dark-300 leading-relaxed">
                    {event.description}
                  </p>
                </div>
                {expandedIndex !== index && (
                  <p className="text-xs text-dark-500 mt-1">Click to expand</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
