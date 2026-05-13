import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelancerRequestDetailComponent } from './freelancer-request-detail.component';

describe('FreelancerRequestDetailComponent', () => {
  let component: FreelancerRequestDetailComponent;
  let fixture: ComponentFixture<FreelancerRequestDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FreelancerRequestDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FreelancerRequestDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
