import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AdminDashboardServices } from '../../services/admin-dashboard.services';
import { AdminItemDetailsComponent as AdminItemDetailsViewComponent } from "../../components/admin-item-details.component/admin-item-details.component";
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-item-details.component',
  standalone: true,
  imports: [AdminItemDetailsViewComponent, CommonModule],
  templateUrl: './admin-item-details.component.html',
  styleUrls: ['./admin-item-details.component.css'],
})
export class AdminItemDetailsComponent implements OnInit {

  order: any = null;
  

  constructor(
    private adminServices: AdminDashboardServices,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    
    this.getItemDetails(this.route.snapshot.params['id']);
  }

  getItemDetails(itemId: number): void {
    this.adminServices.getOrderItemDetails(itemId).subscribe({
      next: (data: any) => {
        this.order = data;
        this.cdr.detectChanges();
        console.log('Item details fetched successfully:', this.order);
      },

      error: (error: any) => {
        console.error('Error fetching item details:', error);
      }
    });
  }

  onRefundBuyer(itemId: number): void {
    
    this.adminServices.refundClient(itemId).subscribe({
      next: () => {
        console.log('Buyer refunded successfully');
        this.getItemDetails(itemId);
        window.location.reload();
      },

      error: (error: any) => {
        console.error('Error refunding buyer:', error);
      }
    });
  }

  onPayFreelancer(itemId: number): void {
    this.adminServices.payFreelancer(itemId).subscribe({
      next: () => {
        console.log('Freelancer paid successfully');
        this.getItemDetails(itemId);
        window.location.reload();
      },

      error: (error: any) => {
        console.error('Error paying freelancer:', error);
      }
    });
  }
}