import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Chart, 
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from 'chart.js';
import { FreelancerOrderService } from '../../services/freelancer-order.service';

@Component({
  selector: 'app-earnings-chart',
  imports: [],
  templateUrl: './earnings-chart.component.html',
  styleUrl: './earnings-chart.component.css',
})
export class EarningsChartComponent implements OnInit {

  chart : any;
  years: number[] = [];
  selectedYear: number = new Date().getFullYear();

  constructor(private freelancerService: FreelancerOrderService) {
    Chart.register(
      LineController,
      LineElement,
      PointElement,
      LinearScale,
      CategoryScale,
      Tooltip,
      Legend
    );
  }

  ngOnInit(): void {
    this.loadData(this.selectedYear);
    this.generateYears();
  }

  generateYears() {
    const currentYear = new Date().getFullYear();

    // show last 10 years (you can change this)
    for (let i = 0; i < 10; i++) {
      this.years.push(currentYear - i);
    }
  }

  onYearChange(event: any) {
    this.selectedYear = Number(event.target.value);
    this.loadData(this.selectedYear);
  }


  loadData(year: number) {
    this.freelancerService.getMonthlyEarnings(year)
    .subscribe((data: any[]) => {

      const labels = data.map(d =>
        new Date(d.year, d.month - 1).toLocaleString('en-US', {
          month: 'short'
        })
      );

      const values = data.map(d => Number(d.total));

      this.createChart(labels, values);
    });
  }

  createChart(labels: string[], values: number[]) {

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('earningsChart', {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Monthly Earnings',

          data: values,

          borderColor: '#4f46e5',
          backgroundColor: 'rgba(79, 70, 229, 0.15)',
          borderWidth: 3,

          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#ffffff',
          pointRadius: 5,
          pointHoverRadius: 7,

          fill: true,
          tension: 0.4
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        animation: {
          duration: 1200,
          easing: 'easeOutQuart'
        },

        plugins: {
          legend: {
            display: true,
            labels: {
              font: {
                size: 14
              }
            }
          },

          tooltip: {
            backgroundColor: '#111827',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            padding: 12,
            displayColors: false
          }
        },

        scales: {
          x: {
            grid: {
              display: false
            }
          },

          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0,0,0,0.05)'
            }
          }
        }
      }
    });
  }
}
