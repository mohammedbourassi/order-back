import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-request-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
],
  templateUrl: './request-table.component.html',
  styleUrl: './request-table.component.css',
})
export class RequestTableComponent {
  
  @Input() orderItems: any[] = [];

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-badge status-complited';
      case 'pending': return 'status-badge status-pending';
      case 'cancelled': return 'status-badge status-cancelled';
      case 'processing': return 'status-badge status-processing';
      case 'paid': return 'status-badge status-paid';
      case 'rejected': return 'status-badge status-rejected';
      default: return '';
    }
  }
}
