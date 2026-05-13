import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminErningChartComponent } from './admin-erning-chart.component';

describe('AdminErningChartComponent', () => {
  let component: AdminErningChartComponent;
  let fixture: ComponentFixture<AdminErningChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminErningChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminErningChartComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
