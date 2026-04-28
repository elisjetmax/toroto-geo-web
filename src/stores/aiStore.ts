import { create } from 'zustand';
import { type AxiosError } from 'axios';
import { queryAi } from '../services/interventionService';
import { useMapStore } from './mapStore';
import type { Intervention } from '../interfaces/intervention';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  query_type?: string;
  hasMapData?: boolean;
}

interface AiState {
  messages: Message[];
  loading: boolean;
  sessionId: string;
  sendMessage: (question: string) => Promise<void>;
  clearMessages: () => void;
}

const MAP_QUERY_TYPES = new Set(['nearest_neighbor', 'within_radius', 'within_area']);

function hasGeom(item: unknown): item is Intervention {
  return typeof item === 'object' && item !== null && 'id' in item && 'geom' in item;
}

function extractInterventions(data: unknown): Intervention[] {
  if (Array.isArray(data)) return data.filter(hasGeom);
  if (hasGeom(data)) return [data];
  return [];
}

export const useAiStore = create<AiState>()((set, get) => ({
  messages: [],
  loading: false,
  sessionId: crypto.randomUUID(),
  sendMessage: async (question: string) => {
    set((state) => ({
      messages: [...state.messages, { role: 'user', content: question }],
      loading: true,
    }));
    try {
      const response = await queryAi(question, get().sessionId);
      const hasMapData = MAP_QUERY_TYPES.has(response.query_type ?? '');

      if (hasMapData && response.data) {
        const interventions = extractInterventions(response.data);
        const map = useMapStore.getState();
        map.setStatusFilter(null);
        map.setRegionFilter(null);
        map.setAiHighlight(interventions.length > 0 ? interventions : null);
      }

      set((state) => ({
        messages: [
          ...state.messages,
          { role: 'assistant', content: response.answer, query_type: response.query_type, hasMapData },
        ],
        loading: false,
      }));
    } catch (err) {
      const apiMessage = (err as AxiosError<{ message?: string }>).response?.data?.message;
      set((state) => ({
        messages: [
          ...state.messages,
          {
            role: 'assistant',
            content: apiMessage ?? 'No pude procesar tu consulta en este momento. Por favor intenta de nuevo.',
          },
        ],
        loading: false,
      }));
    }
  },
  clearMessages: () => {
    useMapStore.getState().clearAiHighlight();
    set({ messages: [] });
  },
}));
