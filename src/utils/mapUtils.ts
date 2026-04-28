import L from 'leaflet';
import type { InterventionStatus } from '../interfaces/intervention';

export const STATUS_COLORS: Record<InterventionStatus, string> = {
  planned: '#64748b',
  in_progress: '#f59e0b',
  completed: '#10b981',
  validated: '#8b5cf6',
};

export const STATUS_LABELS: Record<InterventionStatus, string> = {
  planned: 'Planificada',
  in_progress: 'En progreso',
  completed: 'Completada',
  validated: 'Validada',
};

export const SUBTYPE_ICONS: Record<string, string> = {
  gavion: '🪨',
  reforestacion: '🌳',
  presa_filtrante: '💧',
  terraza: '🏔️',
  zanja: '⛏️',
  bordo: '🌊',
  muestreo_suelo: '🔬',
  muestreo_biodiversidad: '🦋',
};

export function createMarkerIcon(status: InterventionStatus): L.DivIcon {
  const color = STATUS_COLORS[status] ?? '#6b7280';
  return L.divIcon({
    html: `<div style="width:12px;height:12px;background:${color};border:2px solid rgba(255,255,255,0.9);border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.6)"></div>`,
    className: '',
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
}

export function createAiMarkerIcon(status: InterventionStatus): L.DivIcon {
  const color = STATUS_COLORS[status] ?? '#6b7280';
  return L.divIcon({
    html: `<div style="position:relative;width:16px;height:16px">
      <div style="width:16px;height:16px;background:${color};border:2.5px solid #fff;border-radius:50%;box-shadow:0 0 0 3px ${color}55,0 1px 6px rgba(0,0,0,0.7)"></div>
    </div>`,
    className: '',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

export function parseGeoJSON(geomStr: string): [number, number] | null {
  try {
    const g = JSON.parse(geomStr) as { coordinates?: unknown };
    if (!Array.isArray(g.coordinates) || g.coordinates.length < 2) return null;
    const [lng, lat] = g.coordinates as [number, number];
    return [lat, lng];
  } catch {
    return null;
  }
}
