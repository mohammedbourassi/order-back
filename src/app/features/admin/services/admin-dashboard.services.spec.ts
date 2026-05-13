import { TestBed } from '@angular/core/testing';

import { AdminDashboardServices } from './admin-dashboard.services';

describe('AdminDashboardServices', () => {
  let service: AdminDashboardServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminDashboardServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
