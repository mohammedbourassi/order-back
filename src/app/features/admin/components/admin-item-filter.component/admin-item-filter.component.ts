import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-item-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-item-filter.component.html',
  styleUrl: './admin-item-filter.component.css',
})
export class AdminItemFilterComponent {
  @Output() filterChanged = new EventEmitter<any>();

  filters = {
    userId: '',
    status: '',
    freelancerId: '',
    itemId: '',
    itemName: ''
  };

  applyFilters() {
    this.filterChanged.emit(this.filters);
  }

  reset() {
    this.filters = {
      userId: '',
      status: '',
      freelancerId: '',
      itemId: '',
      itemName: ''
    };

    this.filterChanged.emit(this.filters);
  }
}
