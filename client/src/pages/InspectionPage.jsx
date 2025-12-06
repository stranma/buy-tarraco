import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import Section from '../components/Section';
import ResultsModal from '../components/ResultsModal';
import { useInspection } from '../hooks/useInspection';
import { api } from '../api';
import { calculateLocalProgress } from '../utils';

export default function InspectionPage() {
  const { id } = useParams();
  const { inspection, loading, error, saving, setItemStatus } = useInspection(id);
  const [checklistData, setChecklistData] = useState([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    api.getChecklistStructure()
      .then(setChecklistData)
      .catch(console.error);
  }, []);

  if (loading || checklistData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-zinc-500">Nacitani...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Header title="Chyba" showBack />
        <main className="max-w-2xl mx-auto px-4 py-4">
          <div className="card bg-red-500/20 border-red-500/50 text-red-400">
            {error}
          </div>
        </main>
      </div>
    );
  }

  if (!inspection) {
    return null;
  }

  const progress = calculateLocalProgress(inspection.items, checklistData);

  return (
    <div className="min-h-screen pb-24">
      <Header title={inspection.carName} showBack />

      <main className="max-w-2xl mx-auto px-4 py-4">
        {/* Saving indicator */}
        {saving && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-zinc-800 text-zinc-300 text-sm px-3 py-1 rounded-full shadow-lg z-40 flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            Uklada se...
          </div>
        )}

        {/* VIN if present */}
        {inspection.vin && (
          <div className="text-xs text-zinc-500 font-mono mb-3 -mt-1">
            VIN: {inspection.vin}
          </div>
        )}

        {/* Progress bar */}
        <ProgressBar progress={progress} />

        {/* Sections */}
        {checklistData.map(section => (
          <Section
            key={section.id}
            section={section}
            items={inspection.items}
            onItemChange={setItemStatus}
          />
        ))}
      </main>

      {/* Results button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setShowResults(true)}
          className="w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center transition-all active:scale-95"
          aria-label="Zobrazit vysledky"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </button>
      </div>

      {/* Results modal */}
      {showResults && (
        <ResultsModal
          inspection={{ ...inspection, progress }}
          onClose={() => setShowResults(false)}
        />
      )}
    </div>
  );
}
