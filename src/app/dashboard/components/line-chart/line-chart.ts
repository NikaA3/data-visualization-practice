import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Component, computed, input, Input } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-line-chart',
  imports: [CommonModule, BaseChartDirective],
  standalone: true,
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.scss',
})
export class LineChart {
  data = input<number[]>([]);

  lineChartData = computed(() => ({
    labels: this.data().map((_, i) => `T${i + 1}`),
    datasets: [
      {
        data: this.data(),
        label: 'Processed data',
        borderColor: '#42A5f5',
        fill: false,
        tension: 0.3,
      },
    ],
  }));
  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };
}
