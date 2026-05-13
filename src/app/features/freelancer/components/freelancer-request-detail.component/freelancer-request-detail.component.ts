import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-freelancer-request-detail',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './freelancer-request-detail.component.html',
  styleUrl: './freelancer-request-detail.component.css',
})
export class FreelancerRequestDetailComponent {
  @Input() item: any;
  @Input() isLoading: boolean = false;

  @Output() accept = new EventEmitter<void>();
  @Output() reject = new EventEmitter<void>();
  @Output() complete = new EventEmitter<void>();

  onAccept() {
    this.accept.emit();
  }

  onReject() {
    this.reject.emit();
  }

  onComplete() {
    this.complete.emit();
  }
}
