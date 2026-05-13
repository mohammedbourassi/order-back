import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminItemsTableComponent } from './admin-items-table.component';

describe('AdminItemsTableComponent', () => {
  let component: AdminItemsTableComponent;
  let fixture: ComponentFixture<AdminItemsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminItemsTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminItemsTableComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
