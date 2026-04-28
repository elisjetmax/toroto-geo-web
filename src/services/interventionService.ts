import { api } from './apiService';
import type { Intervention } from '../interfaces/intervention';

export interface AiQueryResponse {
  query_type: string;
  answer: string;
  data: unknown;
}

export const getAllInterventions = (): Promise<Intervention[]> =>
  api.get<Intervention[]>('/v1/interventions').then(r => r.data);

export const getNearbyInterventions = (lat: number, lng: number, radius: number): Promise<Intervention[]> =>
  api.get<Intervention[]>('/v1/interventions/nearby', { params: { lat, lng, radius } }).then(r => r.data);

export const queryAi = (question: string, sessionId?: string): Promise<AiQueryResponse> =>
  api.post<AiQueryResponse>('/v1/ai/query', { question, session_id: sessionId }).then(r => r.data);
