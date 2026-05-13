import { ChangeDetectorRef, Component } from '@angular/core';
import { ClientOrderService } from '../../services/client-order.service';
import { ClientDashboardService } from '../../services/client-dashboard.service';
import { Router } from '@angular/router';
import { OrdersTableComponent } from '../../components/orders-table.component/orders-table.component';
import { StatsCardsComponent } from "../../components/stats-cards.component/stats-cards.component";

@Component({
  selector: 'app-dashboard.component',
  standalone: true,
  imports: [OrdersTableComponent, StatsCardsComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  orders: any[] = [];
    pages = 1;
    currentPage = 1;
  
    totalItems = 0;
    pendingCount = 0;
    cancelledCount = 0;
    processingCount = 0;
  
    totalPay = 0;
    refundedAmount = 0;
    refundedCount = 0;
  
    constructor(
      private orderService: ClientOrderService,
      private dashboardService: ClientDashboardService,
      private router: Router,
      private cdr: ChangeDetectorRef
    ) {}
  
    ngOnInit(): void {
      this.loadAll();
    }
  
    loadAll() {
      this.loadOrders();
      this.loadStats();
      this.loadItemStats();
    }
  
    loadOrders() {
      this.orderService.getOrders(this.currentPage).subscribe({
        next: (res) => {
          this.orders = res.orders;
          this.pages = res.total_pages;
          this.cdr.detectChanges();
          console.log('Orders loaded:', this.orders);
        },
        error: (err) => console.error(err)
      });
    }
  
    loadStats() {
      this.dashboardService.getStats().subscribe({
        next: (res) => {
          this.totalItems = res.totalItems;
  
          const map = Object.fromEntries(
            (res.statusCounts || []).map((s: any) => [s.status, s.count])
          );
  
          this.pendingCount = map['pending'] || 0;
          this.cancelledCount = map['cancelled'] || 0;
          this.processingCount = map['processing'] || 0;
  
          this.cdr.detectChanges();
        },
        error: console.error
      });
    }
  
    loadItemStats() {
      this.dashboardService.getOrderItemsStats().subscribe({
        next: (res) => {
          this.totalPay = res.totalPay;
          this.refundedAmount = res.refundedAmount;
  
          const map = Object.fromEntries(
            (res.statusCounts || []).map((s: any) => [s.status, s.count])
          );
  
          this.refundedCount = map['refunded'] || 0;
  
          this.cdr.detectChanges();
        },
        error: console.error
      });
    }
  
    nextPage() {
      if (this.currentPage < this.pages) {
        this.currentPage++;
        this.loadOrders();
      }
    }
  
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.loadOrders();
      }
    }
  
    goToDetails(orderId: number) {
      this.router.navigate(['/orders', orderId]);
    }
  



}
