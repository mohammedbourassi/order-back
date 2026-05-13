import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-cards',
  imports: [],
  templateUrl: './stats-cards.component.html',
  styleUrl: './stats-cards.component.css',
})
export class StatsCardsComponent {
  @Input() totalItems = 0;
  @Input() pendingCount = 0;
  @Input() cancelledCount = 0;
  @Input() processingCount = 0;

  @Input() totalPay = 0;
  @Input() refundedAmount = 0;
  @Input() refundedCount = 0;
}
