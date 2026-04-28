import { create } from 'zustand';
import type { Intervention, InterventionStatus, Region } from '../interfaces/intervention';
import { getAllInterventions, getNearbyInterventions } from '../services/interventionService';

interface LatLng { lat: number; lng: number }

interface MapState {
  interventions: Intervention[];
  loading: boolean;
  error: string | null;
  statusFilter: InterventionStatus | null;
  regionFilter: Region | null;
  selectedIntervention: Intervention | null;
  filtered: Intervention[];
  // nearby mode
  nearbyMode: boolean;
  nearbyCenter: LatLng | null;
  nearbyRadius: number;
  nearbyResults: Intervention[] | null;
  nearbyLoading: boolean;
  // ai highlight
  aiHighlight: Intervention[] | null;
  setAiHighlight: (interventions: Intervention[] | null) => void;
  clearAiHighlight: () => void;
  load: () => Promise<void>;
  setStatusFilter: (s: InterventionStatus | null) => void;
  setRegionFilter: (r: Region | null) => void;
  setSelectedIntervention: (i: Intervention | null) => void;
  toggleNearbyMode: () => void;
  setNearbyRadius: (r: number) => Promise<void>;
  searchNearby: (lat: number, lng: number) => Promise<void>;
  clearNearby: () => void;
}

export function applyFilters(
  interventions: Intervention[],
  statusFilter: InterventionStatus | null,
  regionFilter: Region | null,
): Intervention[] {
  return interventions.filter((iv) => {
    if (statusFilter && iv.status !== statusFilter) return false;
    if (regionFilter && iv.region !== regionFilter) return false;
    return true;
  });
}

export const useMapStore = create<MapState>()((set, get) => ({
  interventions: [],
  loading: false,
  error: null,
  statusFilter: null,
  regionFilter: null,
  selectedIntervention: null,
  filtered: [],
  nearbyMode: false,
  nearbyCenter: null,
  nearbyRadius: 3000,
  nearbyResults: null,
  nearbyLoading: false,
  aiHighlight: null,
  load: async () => {
    set({ loading: true, error: null });
    try {
      const interventions = await getAllInterventions();
      const { statusFilter, regionFilter } = get();
      set({ interventions, filtered: applyFilters(interventions, statusFilter, regionFilter), loading: false });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
  setStatusFilter: (s) => {
    const { interventions, regionFilter } = get();
    set({ statusFilter: s, filtered: applyFilters(interventions, s, regionFilter) });
  },
  setRegionFilter: (r) => {
    const { interventions, statusFilter } = get();
    set({ regionFilter: r, filtered: applyFilters(interventions, statusFilter, r) });
  },
  setSelectedIntervention: (i) => set({ selectedIntervention: i }),
  toggleNearbyMode: () => {
    const { nearbyMode } = get();
    set({ nearbyMode: !nearbyMode, nearbyCenter: null, nearbyResults: null });
  },
  setNearbyRadius: async (r) => {
    set({ nearbyRadius: r });
    const { nearbyCenter } = get();
    if (nearbyCenter) {
      set({ nearbyLoading: true });
      try {
        const results = await getNearbyInterventions(nearbyCenter.lat, nearbyCenter.lng, r);
        set({ nearbyResults: results, nearbyLoading: false });
      } catch (err) {
        set({ nearbyLoading: false, error: (err as Error).message });
      }
    }
  },
  searchNearby: async (lat, lng) => {
    const { nearbyRadius } = get();
    set({ nearbyLoading: true, nearbyCenter: { lat, lng } });
    try {
      const results = await getNearbyInterventions(lat, lng, nearbyRadius);
      set({ nearbyResults: results, nearbyLoading: false });
    } catch (err) {
      set({ nearbyLoading: false, error: (err as Error).message });
    }
  },
  clearNearby: () => set({ nearbyCenter: null, nearbyResults: null }),
  setAiHighlight: (interventions) => set({ aiHighlight: interventions }),
  clearAiHighlight: () => set({ aiHighlight: null }),
}));
