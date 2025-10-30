import { Component, computed, input } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { ChartData } from '../../data.model';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PieController,
  BarController,
  BarElement,
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  ArcElement,
  PieController,
  BarController,
  BarElement,
  Title,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-pie-chart',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './pie-chart.html',
  styleUrl: './pie-chart.scss',
})
export class PieChart {
  data = input<ChartData[]>([]);

  pieChartData = computed(() => ({
    labels: this.data().map((d) => d.name),
    datasets: [
      {
        data: this.data().map((d) => d.value),
        backgroundColor: ['#42A5F5', '#66BB6A', '#FFA726'],
      },
    ],
  }));
  pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'right' },
    },
  };
}
