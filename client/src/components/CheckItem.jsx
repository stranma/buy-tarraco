import { useState } from 'react';

const STATUS_OPTIONS = [
  { value: 'UNCHECKED', label: '-', className: 'bg-zinc-700 text-zinc-400' },
  { value: 'OK', label: 'OK', className: 'bg-green-600 text-white' },
  { value: 'PROBLEM', label: '!', className: 'bg-red-600 text-white' },
  { value: 'NA', label: 'N/A', className: 'bg-zinc-600 text-white' }
];

export default function CheckItem({ text, status, note, onStatusChange }) {
  const [showNote, setShowNote] = useState(!!note);
  const [noteText, setNoteText] = useState(note || '');

  const currentStatus = STATUS_OPTIONS.find(s => s.value === status) || STATUS_OPTIONS[0];

  const cycleStatus = () => {
    const currentIndex = STATUS_OPTIONS.findIndex(s => s.value === status);
    const nextIndex = (currentIndex + 1) % STATUS_OPTIONS.length;
    const nextStatus = STATUS_OPTIONS[nextIndex];

    // Show note input when setting to PROBLEM
    if (nextStatus.value === 'PROBLEM') {
      setShowNote(true);
    }

    onStatusChange(nextStatus.value, noteText || null);
  };

  const handleNoteChange = (e) => {
    const value = e.target.value;
    setNoteText(value);
    onStatusChange(status, value || null);
  };

  const handleNoteFocus = () => {
    // When note field is focused, ensure we're in PROBLEM status
    if (status !== 'PROBLEM') {
      onStatusChange('PROBLEM', noteText || null);
    }
  };

  return (
    <div className="py-2 border-b border-zinc-800 last:border-0">
      <div className="flex items-start gap-3">
        {/* Status toggle button */}
        <button
          onClick={cycleStatus}
          className={`
            flex-shrink-0 w-12 h-8 rounded-lg font-medium text-sm
            transition-all duration-200 active:scale-95
            ${currentStatus.className}
          `}
        >
          {currentStatus.label}
        </button>

        {/* Item text */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm leading-relaxed ${status === 'OK' ? 'text-zinc-400' : 'text-zinc-200'}`}>
            {text}
          </p>

          {/* Note toggle for non-problem items */}
          {status !== 'PROBLEM' && !showNote && (
            <button
              onClick={() => setShowNote(true)}
              className="mt-1 text-xs text-zinc-500 hover:text-zinc-400 transition-colors"
            >
              + Poznamka
            </button>
          )}

          {/* Note input */}
          {(showNote || status === 'PROBLEM') && (
            <div className="mt-2">
              <input
                type="text"
                value={noteText}
                onChange={handleNoteChange}
                onFocus={handleNoteFocus}
                placeholder="Poznamka..."
                className="w-full px-3 py-1.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg
                  text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
