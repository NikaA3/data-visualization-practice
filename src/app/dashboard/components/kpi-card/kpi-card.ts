import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-kpi-card',
  imports: [CommonModule],
  templateUrl: './kpi-card.html',
  styleUrl: './kpi-card.scss',
})
export class KpiCard {
  title = input<string>('');
  value = input<number>(0);
  change = input<number>(0);

  changeClass = computed(() =>
    this.change() > 0 ? 'positive' : this.change() < 0 ? 'negative' : ''
  );

  formatedChange = computed(() => {
    this.change() > 0 ? `+${this.change()}%` : `${this.change()}%`;
  });
}
