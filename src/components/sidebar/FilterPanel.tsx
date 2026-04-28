import { useMapStore } from '../../stores/mapStore';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/mapUtils';
import type { InterventionStatus, Region } from '../../interfaces/intervention';

const STATUSES: InterventionStatus[] = ['planned', 'in_progress', 'completed', 'validated'];
const REGIONS: Region[] = ['north', 'central', 'west', 'east', 'south', 'cluster_test_area'];

const REGION_LABELS: Record<Region, string> = {
  north: 'Norte',
  central: 'Central',
  west: 'Oeste',
  east: 'Este',
  south: 'Sur',
  cluster_test_area: 'Test',
};

export default function FilterPanel() {
  const { statusFilter, regionFilter, setStatusFilter, setRegionFilter } = useMapStore();

  return (
    <div className="px-3 py-3 border-b border-gray-800">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Estado</p>
      <div className="flex flex-wrap gap-1 mb-3">
        <button
          onClick={() => setStatusFilter(null)}
          className={`text-xs px-2 py-1 rounded transition-colors ${
            statusFilter === null
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          Todos
        </button>
        {STATUSES.map((s) => (
          <div key={s} className="relative group">
            <button
              onClick={() => setStatusFilter(s)}
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded transition-colors ${
                statusFilter === s
                  ? 'bg-gray-700 text-white ring-1 ring-white/20'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full inline-block shrink-0"
                style={{ background: STATUS_COLORS[s] }}
              />
              {STATUS_LABELS[s]}
            </button>
            <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 text-[10px] text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity z-50">
              {s}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Región</p>
      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setRegionFilter(null)}
          className={`text-xs px-2 py-1 rounded transition-colors ${
            regionFilter === null
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          Todas
        </button>
        {REGIONS.map((r) => (
          <div key={r} className="relative group">
            <button
              onClick={() => setRegionFilter(r)}
              className={`text-xs px-2 py-1 rounded transition-colors ${
                regionFilter === r
                  ? 'bg-gray-700 text-white ring-1 ring-white/20'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {REGION_LABELS[r]}
            </button>
            <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 text-[10px] text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity z-50">
              {r}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
