import { Link } from 'react-router-dom';
import { formatDateTime } from '../utils';

export default function InspectionList({ inspections, onDelete }) {
  if (inspections.length === 0) {
    return (
      <div className="card text-center py-8">
        <div className="text-4xl mb-4">🚗</div>
        <p className="text-zinc-400 mb-4">Zatim zadne kontroly</p>
        <Link to="/new" className="btn btn-primary inline-block">
          Zalozit prvni kontrolu
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {inspections.map(inspection => (
        <InspectionCard
          key={inspection.id}
          inspection={inspection}
          onDelete={() => onDelete(inspection.id)}
        />
      ))}
    </div>
  );
}

function InspectionCard({ inspection, onDelete }) {
  const { id, carName, vin, updatedAt, progress } = inspection;
  const { checked, total, score, problem } = progress;
  const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;

  return (
    <div className="card relative overflow-hidden">
      <Link to={`/inspection/${id}`} className="block">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-white truncate">{carName}</h3>
            {vin && (
              <p className="text-xs text-zinc-500 mt-0.5 font-mono">{vin}</p>
            )}
            <p className="text-xs text-zinc-500 mt-1">
              {formatDateTime(updatedAt)}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Score badge */}
            <div className={`
              px-2 py-1 rounded text-sm font-medium
              ${score >= 80 ? 'bg-green-500/20 text-green-400' :
                score >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'}
            `}>
              {score}%
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-zinc-500 mb-1">
            <span>{checked}/{total} kontrolovano</span>
            {problem > 0 && (
              <span className="text-red-400">{problem} problem</span>
            )}
          </div>
          <div className="h-1.5 bg-zinc-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </Link>

      {/* Delete button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.confirm(`Opravdu smazat kontrolu "${carName}"?`)) {
            onDelete();
          }
        }}
        className="absolute top-3 right-3 p-2 rounded-lg hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-colors"
        aria-label="Delete"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
