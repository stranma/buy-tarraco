import { useState } from 'react';
import { copyToClipboard } from '../utils';
import { api } from '../api';

export default function ResultsModal({ inspection, onClose }) {
  const [exportText, setExportText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadExport = async () => {
    if (exportText) return;
    setLoading(true);
    try {
      const text = await api.exportInspection(inspection.id);
      setExportText(text);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await loadExport();
    if (exportText) {
      const success = await copyToClipboard(exportText);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleShare = async () => {
    await loadExport();
    if (navigator.share && exportText) {
      try {
        await navigator.share({
          title: `Kontrola: ${inspection.carName}`,
          text: exportText
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Share failed:', error);
        }
      }
    } else {
      handleCopy();
    }
  };

  const { progress } = inspection;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="bg-zinc-900 rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-semibold">Vysledky kontroly</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto">
          {/* Score */}
          <div className="text-center mb-6">
            <div className={`
              inline-flex items-center justify-center w-24 h-24 rounded-full text-3xl font-bold
              ${progress.score >= 80 ? 'bg-green-500/20 text-green-400' :
                progress.score >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'}
            `}>
              {progress.score}%
            </div>
            <p className="mt-2 text-zinc-400">Celkove skore</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-zinc-800 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-green-500">{progress.ok}</div>
              <div className="text-xs text-zinc-500 mt-1">OK</div>
            </div>
            <div className="bg-zinc-800 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-red-500">{progress.problem}</div>
              <div className="text-xs text-zinc-500 mt-1">Problemy</div>
            </div>
            <div className="bg-zinc-800 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-zinc-400">{progress.na}</div>
              <div className="text-xs text-zinc-500 mt-1">N/A</div>
            </div>
          </div>

          {/* Progress */}
          <div className="bg-zinc-800 rounded-xl p-3 mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-400">Zkontrolovano</span>
              <span className="text-white">{progress.checked} / {progress.total}</span>
            </div>
            <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500"
                style={{ width: `${Math.round((progress.checked / progress.total) * 100)}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              disabled={loading}
              className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Zkopirovano!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Kopirovat
                </>
              )}
            </button>

            {navigator.share && (
              <button
                onClick={handleShare}
                disabled={loading}
                className="flex-1 btn btn-primary flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Sdilet
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
