import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import InspectionList from '../components/InspectionList';
import NewInspectionModal from '../components/NewInspectionModal';
import { api } from '../api';

export default function HomePage() {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadInspections();
  }, []);

  const loadInspections = async () => {
    try {
      const data = await api.getInspections();
      setInspections(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (carName, vin) => {
    const inspection = await api.createInspection(carName, vin);
    navigate(`/inspection/${inspection.id}`);
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteInspection(id);
      setInspections(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-zinc-500">Nacitani...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <Header title="Tarraco Checklist" showLogout />

      <main className="max-w-2xl mx-auto px-4 py-4">
        {error ? (
          <div className="card bg-red-500/20 border-red-500/50 text-red-400">
            {error}
          </div>
        ) : (
          <InspectionList inspections={inspections} onDelete={handleDelete} />
        )}
      </main>

      {/* Floating action button */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setShowNewModal(true)}
          className="w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center transition-all active:scale-95"
          aria-label="Nova kontrola"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* New inspection modal */}
      {showNewModal && (
        <NewInspectionModal
          onClose={() => setShowNewModal(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}
