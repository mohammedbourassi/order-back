import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClientOrderService } from '../../services/client-order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-details.component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.css',
})
export class OrderDetailsComponent {
  order: any = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private orderService: ClientOrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadOrder(id);
  }

  loadOrder(id: string) {
    this.loading = true;

    this.orderService.getOrder(id).subscribe({
        next:(res) => {
          this.order = res;
          this.loading = false;
          this.cdr.detectChanges();
          console.log('Order details loaded', this.order);
        },
        error: (err) => {
          console.error('Failed to load order details', err);
          this.loading = false;
        }
    });
  }

  cancelItem(orderId: number, serviceId: number) {
    this.orderService.cancelOrderItem(orderId, serviceId).subscribe({
      next: () => this.loadOrder(orderId.toString()),
      error: (err) => console.error(err)
    });
  }


    stepOne(status: string): string {
    
    if (status === 'pending' ) {
      return 'step0 active text-left';
    }
    if (status === 'processing' || status === 'accepted') {
      return 'step0 active text-left';
    }
    if (status === 'completed' || status === 'paid') {
      return 'step0 active text-left';
    }
    if (status === 'cancelled' || status === 'rejected') {
      return 'step0 disactive  text-muted text-left';
    }
    return '';
  }

  stepTwo(status: string): string {
    
    if (status === 'pending' ) {
      return 'step0 text-muted text-center';
    }
    if (status === 'processing' || status === 'accepted') {
      return 'step0 active text-center';
    }
    if (status === 'completed' || status === 'paid') {
      return 'step0 active text-center';
    }
    if (status === 'cancelled' || status === 'rejected') {
      return 'step0 disactive  text-muted text-center';
    }
    return '';
  }


  stepThree(status: string): string {
    
    if (status === 'pending' ) {
      return 'step0 text-muted text-right';
    }
    if (status === 'processing'|| status === 'accepted') {
      return 'step0 text-muted text-right';
    }
    if (status === 'completed' || status === 'paid') {
      return 'step0 active text-right';
    }
    if (status === 'cancelled' || status === 'rejected') {
      return 'step0 disactive  text-muted text-right';
    }
    return '';
  }
}
