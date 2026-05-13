import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EarningsChartComponent } from './earnings-chart.component';

describe('EarningsChartComponent', () => {
  let component: EarningsChartComponent;
  let fixture: ComponentFixture<EarningsChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EarningsChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EarningsChartComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
