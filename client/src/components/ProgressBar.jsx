export default function ProgressBar({ progress }) {
  const { checked, total, ok, problem, na, score } = progress;
  const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-zinc-400">Postup</span>
        <span className="text-sm font-medium">
          {checked} / {total} ({percentage}%)
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-zinc-700 rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-primary-500 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-zinc-300">{ok}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-zinc-300">{problem}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-zinc-500" />
            <span className="text-zinc-300">{na}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-zinc-400">Skore:</span>
          <span className={`font-bold ${score >= 80 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
            {score}%
          </span>
        </div>
      </div>
    </div>
  );
}
