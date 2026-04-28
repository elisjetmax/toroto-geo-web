import { useRef } from 'react';
import { useMapStore, applyFilters } from '../../stores/mapStore';

export default function NearbyPanel() {
  const {
    nearbyMode, nearbyRadius, nearbyResults, nearbyLoading, nearbyCenter,
    statusFilter, regionFilter,
    toggleNearbyMode, setNearbyRadius, clearNearby,
  } = useMapStore();

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const radiusKm = (nearbyRadius / 1000).toFixed(1);

  const handleRadiusChange = (value: number) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setNearbyRadius(value); }, 300);
  };

  const filteredCount = nearbyResults
    ? applyFilters(nearbyResults, statusFilter, regionFilter).length
    : null;

  return (
    <div className="px-3 py-3 border-b border-gray-800">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Radio de búsqueda</p>
        <button
          onClick={toggleNearbyMode}
          className={`text-xs px-2 py-1 rounded transition-colors font-medium ${
            nearbyMode
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {nearbyMode ? '✕ Desactivar' : '⊙ Activar'}
        </button>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <input
          type="range"
          min={500}
          max={20000}
          step={500}
          value={nearbyRadius}
          onChange={(e) => handleRadiusChange(Number(e.target.value))}
          className="flex-1 accent-emerald-500 cursor-pointer"
        />
        <span className="text-xs text-gray-300 w-12 text-right">{radiusKm} km</span>
      </div>

      {nearbyMode && !nearbyCenter && (
        <p className="text-xs text-emerald-400 animate-pulse">
          Haz click en el mapa para buscar…
        </p>
      )}

      {nearbyLoading && (
        <p className="text-xs text-gray-500 animate-pulse">Buscando…</p>
      )}

      {nearbyCenter && nearbyResults !== null && !nearbyLoading && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">
            <span className="text-emerald-400 font-bold text-sm">{filteredCount}</span>
            {' '}intervenciones en {radiusKm} km
            {(statusFilter ?? regionFilter) && (
              <span className="text-gray-600"> (filtradas)</span>
            )}
          </span>
          <button
            onClick={clearNearby}
            className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
          >
            Limpiar
          </button>
        </div>
      )}
    </div>
  );
}
