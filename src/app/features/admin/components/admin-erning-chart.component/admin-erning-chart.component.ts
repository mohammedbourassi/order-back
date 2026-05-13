import { Component, OnInit } from '@angular/core';
import { AdminDashboardServices } from '../../services/admin-dashboard.services';
import { Chart, 
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from 'chart.js';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-admin-erning-chart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-erning-chart.component.html',
  styleUrl: './admin-erning-chart.component.css',
})
export class AdminErningChartComponent implements OnInit {
  chart : any;
    years: number[] = [];
    selectedYear: number = new Date().getFullYear();
  
    constructor(private adminService: AdminDashboardServices) {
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
      this.adminService.getMonthlyEarnings(year)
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
