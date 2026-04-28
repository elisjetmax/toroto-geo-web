import { useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import { useMapStore, applyFilters } from '../../stores/mapStore';
import { createMarkerIcon, createAiMarkerIcon, parseGeoJSON, STATUS_COLORS, STATUS_LABELS, SUBTYPE_ICONS } from '../../utils/mapUtils';
import type { Intervention } from '../../interfaces/intervention';

function InterventionPopup({ intervention }: { intervention: Intervention }) {
  const statusColor = STATUS_COLORS[intervention.status] ?? '#6b7280';
  const statusLabel = STATUS_LABELS[intervention.status] ?? intervention.status;
  const subtypeIcon = SUBTYPE_ICONS[intervention.subtype] ?? '📍';

  return (
    <div className="min-w-48 text-sm">
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
          style={{ background: statusColor }}
        />
        <span className="font-semibold" style={{ color: statusColor }}>{statusLabel}</span>
      </div>
      <div className="text-gray-300 mb-1">
        {subtypeIcon} <span className="capitalize">{intervention.subtype.replace(/_/g, ' ')}</span>
      </div>
      <div className="text-gray-400 text-xs space-y-0.5">
        <div>Región: <span className="text-gray-300 capitalize">{intervention.region.replace(/_/g, ' ')}</span></div>
        <div>Operador: <span className="text-gray-300">{intervention.operator_id}</span></div>
        <div>Fecha: <span className="text-gray-300">{intervention.date}</span></div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs text-gray-400">Calidad:</span>
        <div className="flex-1 bg-gray-700 rounded-full h-1.5">
          <div
            className="h-1.5 rounded-full bg-emerald-400"
            style={{ width: `${Math.min(intervention.quality_score * 100, 100)}%` }}
          />
        </div>
        <span className="text-xs text-gray-300">{(intervention.quality_score * 100).toFixed(0)}%</span>
      </div>
      <div className="mt-1.5">
        <span className="inline-block text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded">
          {intervention.priority}
        </span>
      </div>
    </div>
  );
}

function MapClickHandler({ onCopy }: { onCopy: (text: string) => void }) {
  const { nearbyMode, searchNearby } = useMapStore();
  useMapEvents({
    click(e) {
      if (nearbyMode) {
        void searchNearby(e.latlng.lat, e.latlng.lng);
      } else {
        const text = `${e.latlng.lat.toFixed(6)},${e.latlng.lng.toFixed(6)}`;
        void navigator.clipboard.writeText(text).then(() => onCopy(text));
      }
    },
  });
  return null;
}

export default function InterventionMap() {
  const {
    filtered, setSelectedIntervention,
    nearbyMode, nearbyCenter, nearbyRadius, nearbyResults,
    statusFilter, regionFilter,
    aiHighlight,
  } = useMapStore();
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 2000);
  };

  const displayInterventions = useMemo(() => {
    if (aiHighlight) return aiHighlight;
    if (nearbyMode && nearbyResults) return applyFilters(nearbyResults, statusFilter, regionFilter);
    return filtered;
  }, [aiHighlight, nearbyMode, nearbyResults, statusFilter, regionFilter, filtered]);

  return (
    <MapContainer
      center={[20.67, -103.35]}
      zoom={11}
      style={{ width: '100%', height: '100%' }}
      className={`w-full h-full ${nearbyMode ? 'cursor-crosshair' : ''}`}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        maxZoom={20}
      />
      <MapClickHandler onCopy={handleCopy} />
      {toast && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] bg-gray-900/90 text-emerald-400 text-xs px-3 py-1.5 rounded-full border border-emerald-700/50 shadow-lg pointer-events-none animate-fade-in">
          📋 Coordenadas copiadas en memoria ({toast})
        </div>
      )}
      {nearbyCenter && (
        <Circle
          center={[nearbyCenter.lat, nearbyCenter.lng]}
          radius={nearbyRadius}
          pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.08, weight: 2 }}
        />
      )}
      {displayInterventions.map((intervention) => {
        if (!intervention.geom) return null;
        const coords = parseGeoJSON(intervention.geom);
        if (!coords) return null;
        return (
          <Marker
            key={intervention.id}
            position={coords}
            icon={aiHighlight ? createAiMarkerIcon(intervention.status) : createMarkerIcon(intervention.status)}
            eventHandlers={{ click: () => setSelectedIntervention(intervention) }}
          >
            <Popup className="dark-popup">
              <InterventionPopup intervention={intervention} />
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
