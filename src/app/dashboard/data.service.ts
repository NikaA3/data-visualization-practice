import { Injectable, signal } from '@angular/core';
import { ChartData, EnrichmentRecord, KpiData } from './data.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  kpis = signal<KpiData[]>([
    { title: 'Processed Items', value: 3200, change: +12 },
    { title: 'Pending Tasks', value: 140, change: -4 },
    { title: 'Active Pipelines', value: 6, change: +1 },
  ]);

  pieData = signal<ChartData[]>([
    { name: 'Completed', value: 68 },
    { name: 'Pending', value: 22 },
    { name: 'Failed', value: 10 },
  ]);

  lineData = signal<number[]>([150, 200, 250, 280, 320, 400]);

  enrichments = signal<EnrichmentRecord[]>([
    {
      id: 1,
      original: 'Product A',
      enriched: 'Product A (v2)',
      confidence: 95,
      status: 'completed',
    },
    {
      id: 2,
      original: 'Product B',
      enriched: 'Product B - updated info',
      confidence: 88,
      status: 'processing',
    },
    { id: 3, original: 'Product C', status: 'pending' },
  ]);
}
