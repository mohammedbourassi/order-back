import { TestBed } from '@angular/core/testing';

import { FreelancerOrderService } from './freelancer-order.service';

describe('FreelancerOrderService', () => {
  let service: FreelancerOrderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FreelancerOrderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
