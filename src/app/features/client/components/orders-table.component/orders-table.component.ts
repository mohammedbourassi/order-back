import { CommonModule, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders-table',
  standalone: true,
  imports: [
    NgClass, 
    CommonModule,
    RouterLink
  ],
  templateUrl: './orders-table.component.html',
  styleUrl: './orders-table.component.css',
})
export class OrdersTableComponent {
  @Input() orders: any[] = [];

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-badge status-complited';
      case 'pending': return 'status-badge status-pending';
      case 'cancelled': return 'status-badge status-cancelled';
      case 'processing': return 'status-badge status-processing';
      case 'partial': return 'status-badge status-partial';
      default: return '';
    }
  }
}
