export interface Intervention {
  id: string;
  subtype: InterventionSubtype;
  status: InterventionStatus;
  project_id: string;
  region: Region;
  geom?: string;
  date: string;
  intervention_timestamp: string;
  operator_id: string;
  priority: string;
  quality_score: number;
  extra_metadata?: Record<string, unknown>;
  metrics?: Record<string, unknown>;
}

export type InterventionSubtype =
  | 'gavion'
  | 'reforestacion'
  | 'presa_filtrante'
  | 'terraza'
  | 'zanja'
  | 'bordo'
  | 'muestreo_suelo'
  | 'muestreo_biodiversidad';

export type InterventionStatus = 'validated' | 'in_progress' | 'planned' | 'completed';

export type Region = 'north' | 'central' | 'west' | 'east' | 'south' | 'cluster_test_area';
