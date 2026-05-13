import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-admin-cards',
  imports: [],
  templateUrl: './admin-cards.component.html',
  styleUrl: './admin-cards.component.css',
})
export class AdminCardsComponent {
  @Input() totalItems = 0;
  @Input() totalRevenue = 0;
  
  @Input() pendingCount = 0;
  @Input() processingCount = 0;
  @Input() completedCount = 0;
  @Input() cancelledCount = 0;
  @Input() rejectedCount = 0;
  @Input() paidCount = 0;
}
