import { ChangeDetectorRef, Component } from '@angular/core';
import { AdminItemsTableComponent } from "../../components/admin-items-table.component/admin-items-table.component";
import { AdminDashboardServices } from '../../services/admin-dashboard.services';
import { AdminCardsComponent } from "../../components/admin-cards.component/admin-cards.component";
import { AdminItemFilterComponent } from "../../components/admin-item-filter.component/admin-item-filter.component";
import { AdminErningChartComponent } from "../../components/admin-erning-chart.component/admin-erning-chart.component";

@Component({
  selector: 'app-admin-dashboard.component',
  standalone: true,
  imports: [AdminItemsTableComponent, AdminCardsComponent, AdminItemFilterComponent, AdminErningChartComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent {
  orderItems: any;

  currentPage = 1;
  pages = 1;

  userId = '';
  status = '';
  freelancerId = '';
  itemId = '';
  itemName = '';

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
    private adminDashboardServices: AdminDashboardServices,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadItems();
    this.loadStats();
  }

  loadItems() {
    this.adminDashboardServices.getOrderItems(this.userId, this.status, this.freelancerId, this.itemId, this.itemName, this.currentPage).subscribe({
      next: (response: any) => {
        console.log(this.itemId);
        this.orderItems = response.orderItems;
        this.pages = response.pages;
        console.log(response);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching order items:', error);
      }
    });
  }

  loadStats() {
    this.adminDashboardServices.getStats().subscribe((res: any) => {
      this.totalItems = res.totalItems;
      this.totalRevenue = res.totalRevenue.toFixed(2);
      console.log(res);
      const map = Object.fromEntries(
        (res.data || []).map((s: any) => [s.status, s.count])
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

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadItems();
    }
  }

  nextPage() {
    if (this.currentPage < this.pages) {
      this.currentPage++;
      this.loadItems();
    }
  }

  onFilterChange(filters: any) {
    this.userId = filters.userId;
    this.status = filters.status;
    this.freelancerId = filters.freelancerId;
    this.itemId = filters.itemId;
    this.itemName = filters.itemName;

    this.currentPage = 1;
    this.loadItems();
  }


}
