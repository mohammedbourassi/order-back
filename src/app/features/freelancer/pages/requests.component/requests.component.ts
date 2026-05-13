import { ChangeDetectorRef, Component } from '@angular/core';
import { RequestCardsComponent } from "../../components/request-cards.component/request-cards.component";
import { FreelancerOrderService } from '../../services/freelancer-order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RequestTableComponent } from "../../components/request-table.component/request-table.component";
import { EarningsChartComponent } from "../../components/earnings-chart.component/earnings-chart.component";

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [
    RequestCardsComponent,
    CommonModule,
    FormsModule,
    RequestTableComponent,
    EarningsChartComponent
],
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.css',
})
export class RequestsComponent {
  orderItems: any[] = [];

  currentPage = 1;
  pages = 1;

  search = '';
  status = '';

  loading = false;

  totalItems = 0;
  totalRevenue = 0;

  pendingCount = 0;
  processingCount = 0;
  completedCount = 0;
  cancelledCount = 0;
  rejectedCount = 0;
  paidCount = 0;

  constructor(
    private service: FreelancerOrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.loadItems();
    this.loadStats();
  }

  // =========================
  // LOAD ITEMS
  // =========================
  loadItems() {
    this.loading = true;

    this.service.getRequests(this.currentPage, this.search, this.status)
      .subscribe({
        next: (res) => {
          this.orderItems = res.orderItems;
          this.pages = res.pages;
          this.loading = false;
          console.log('Loaded items:', this.orderItems);
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.loading = false;
          console.log('Fetching items with:', error);
        }
      });
  }

  // =========================
  // LOAD STATS
  // =========================
  loadStats() {
    this.service.getStats().subscribe(res => {
      this.totalItems = res.totalItems;
      this.totalRevenue = res.totalRevenue;
      console.log(res);
      const map = Object.fromEntries(
        (res.statusCounts || []).map((s: any) => [s.status, s.count])
      );

      this.pendingCount = map['pending'] || 0;
      this.processingCount = map['processing'] || 0;
      this.completedCount = map['completed'] || 0;
      this.cancelledCount = map['cancelled'] || 0;
      this.rejectedCount = map['rejected'] || 0;
      this.paidCount = map['paid'] || 0;
      this.cdr.detectChanges();
    });
  }

  // =========================
  // PAGINATION
  // =========================
  nextPage() {
    if (this.currentPage < this.pages) {
      this.currentPage++;
      this.loadItems();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadItems();
    }
  }

  applyFilters() {
    this.currentPage = 1;
    this.loadItems();
  }

  resetFilters() {
    this.search = '';
    this.status = '';
    this.currentPage = 1;
    this.loadItems();
  }

  // =========================
  // UI
  // =========================
  getStatusClass(status: string) {
    return 'status-' + status;
  }
}
