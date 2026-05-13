import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FreelancerOrderService } from '../../services/freelancer-order.service';
import { ActivatedRoute } from '@angular/router';
import { FreelancerRequestDetailComponent } from "../../components/freelancer-request-detail.component/freelancer-request-detail.component";

@Component({
  selector: 'app-request-detail',
  imports: [CommonModule, FreelancerRequestDetailComponent],
  templateUrl: './request-detail.component.html',
  styleUrl: './request-detail.component.css',
})
export class RequestDetailComponent {
  item: any;
  id!: number;

  isLoading = false;
  isProcessing = false;

  constructor(
    private route: ActivatedRoute,
    private orderService: FreelancerOrderService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.id);
    this.loadItem();
  }

  // ================= LOAD ITEM =================
  loadItem() {
    this.isLoading = true;

    this.orderService.getFreelancerItemById(this.id).subscribe({
      next: (data) => {
        this.item = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  // ================= ACTION HANDLER =================
  handleAction(action: 'accept' | 'reject' | 'complete') {
    if (!this.item) return;

    this.isProcessing = true;

    let request;

    if (action === 'accept') {
      request = this.orderService.accept(this.item.orderId, this.item.id);
    } else if (action === 'reject') {
      request = this.orderService.reject(this.item.orderId, this.item.id);
    } else if (action === 'complete') {
      request = this.orderService.complete(this.item.orderId, this.item.id);
    }

    if (request) {
      request.subscribe({
        next: () => {
          this.updateStatus(action);
          this.loadItem(); // Refresh item details
          this.isProcessing = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.isProcessing = false;
        }
      });
    }
  }

  // ================= UPDATE UI =================
  private updateStatus(action: string) {
    if (action === 'accept') {
      this.item.status = 'processing';
    }

    if (action === 'reject') {
      this.item.status = 'rejected';
    }

    if (action === 'complete') {
      this.item.status = 'completed';
    }
  }
}
