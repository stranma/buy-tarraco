import { useState } from 'react';
import CheckItem from './CheckItem';

export default function Section({ section, items, onItemChange }) {
  const [expanded, setExpanded] = useState(false);

  // Calculate section progress
  let total = 0;
  let checked = 0;
  let problems = 0;

  section.subsections.forEach((sub, subIndex) => {
    sub.items.forEach((_, itemIndex) => {
      total++;
      const key = `${section.id}-${subIndex}-${itemIndex}`;
      const item = items[key];
      if (item && item.status !== 'UNCHECKED') {
        checked++;
        if (item.status === 'PROBLEM') problems++;
      }
    });
  });

  const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;
  const isComplete = checked === total;

  return (
    <div className="card mb-3 overflow-hidden">
      {/* Section header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-0 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{section.icon}</span>
          <div>
            <h3 className="font-medium text-white">{section.title}</h3>
            <p className="text-xs text-zinc-500">
              {checked}/{total} kontrolovano
              {problems > 0 && <span className="text-red-500 ml-2">({problems} problem)</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Progress circle */}
          <div className="relative w-10 h-10">
            <svg className="w-10 h-10 transform -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="#3f3f46"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke={isComplete ? '#22c55e' : problems > 0 ? '#ef4444' : '#f97316'}
                strokeWidth="3"
                strokeDasharray={`${percentage * 0.94} 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
              {percentage}%
            </span>
          </div>

          {/* Expand arrow */}
          <svg
            className={`w-5 h-5 text-zinc-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Section content */}
      {expanded && (
        <div className="mt-4 animate-fade-in">
          {section.subsections.map((subsection, subIndex) => (
            <div key={subIndex} className="mb-4 last:mb-0">
              <h4 className="text-sm font-medium text-primary-500 mb-2 uppercase tracking-wide">
                {subsection.title}
              </h4>
              <div className="space-y-0">
                {subsection.items.map((itemText, itemIndex) => {
                  const key = `${section.id}-${subIndex}-${itemIndex}`;
                  const item = items[key] || { status: 'UNCHECKED', note: null };

                  return (
                    <CheckItem
                      key={key}
                      text={itemText}
                      status={item.status}
                      note={item.note}
                      onStatusChange={(status, note) =>
                        onItemChange(section.id, subIndex, itemIndex, status, note)
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
