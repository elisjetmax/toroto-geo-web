import { useMapStore } from '../../stores/mapStore';

export default function AppHeader() {
  const total = useMapStore((s) => s.interventions.length);

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800 shrink-0">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
        <span className="text-white font-bold text-sm tracking-wider">TOROTO GEO</span>
        <span className="text-gray-400 text-xs">Monitor de intervenciones ambientales</span>
      </div>
      {total > 0 && (
        <span className="bg-emerald-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
          {total} intervenciones
        </span>
      )}
    </header>
  );
}
