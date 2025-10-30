import { Component, input } from '@angular/core';
import { EnrichmentRecord } from '../../data.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-enrichment-table',
  imports: [CommonModule],
  templateUrl: './enrichment-table.html',
  styleUrl: './enrichment-table.scss',
})
export class EnrichmentTable {
  data = input<EnrichmentRecord[]>([]);
}
