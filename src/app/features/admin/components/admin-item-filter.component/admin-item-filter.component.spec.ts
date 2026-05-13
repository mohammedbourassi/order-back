import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminItemFilterComponent } from './admin-item-filter.component';

describe('AdminItemFilterComponent', () => {
  let component: AdminItemFilterComponent;
  let fixture: ComponentFixture<AdminItemFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminItemFilterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminItemFilterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
