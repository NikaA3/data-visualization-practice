export interface KpiData {
  title: string;
  value: number;
  change: number;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface EnrichmentRecord {
  id: number;
  original: string;
  enriched?: string;
  confidence?: number;
  status: 'completed' | 'processing' | 'pending';
}
