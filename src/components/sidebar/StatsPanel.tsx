import { useMapStore } from '../../stores/mapStore';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/mapUtils';
import type { InterventionStatus } from '../../interfaces/intervention';

const STATUSES: InterventionStatus[] = ['planned', 'in_progress', 'completed', 'validated'];

export default function StatsPanel() {
  const { interventions, loading } = useMapStore();

  const countByStatus = (status: InterventionStatus) =>
    interventions.filter((iv) => iv.status === status).length;

  return (
    <div className="px-3 py-3 border-b border-gray-800">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Resumen</p>
        {loading && (
          <span className="text-xs text-emerald-400 animate-pulse">Cargando...</span>
        )}
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-gray-400 text-xs">Total</span>
        <span className="text-white font-bold text-lg">{interventions.length}</span>
      </div>
      <div className="space-y-1.5">
        {STATUSES.map((s) => {
          const count = countByStatus(s);
          const pct = interventions.length > 0 ? (count / interventions.length) * 100 : 0;
          return (
            <div key={s} className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: STATUS_COLORS[s] }}
              />
              <span className="text-gray-400 text-xs flex-1">{STATUS_LABELS[s]}</span>
              <div className="w-16 bg-gray-800 rounded-full h-1 overflow-hidden">
                <div
                  className="h-1 rounded-full transition-all"
                  style={{ width: `${pct}%`, background: STATUS_COLORS[s] }}
                />
              </div>
              <span className="text-gray-300 text-xs w-4 text-right">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
