import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { KpiCard } from './components/kpi-card/kpi-card';
import { EnrichmentTable } from './components/enrichment-table/enrichment-table';
import { LineChart } from './components/line-chart/line-chart';
import { PieChart } from './components/pie-chart/pie-chart';
import { DataService } from './data.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, KpiCard, EnrichmentTable, LineChart, PieChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  constructor(public dataService: DataService) {}
}
