import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-admin-item-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-item-details.component.html',
  styleUrl: './admin-item-details.component.css',
})
export class AdminItemDetailsComponent {
  @Input() order: any;

  @Output() refund = new EventEmitter<void>();
  @Output() pay = new EventEmitter<void>();

  refundClient() {
    this.refund.emit();
  }

  payFreelancer() {
    this.pay.emit();
  }

}
