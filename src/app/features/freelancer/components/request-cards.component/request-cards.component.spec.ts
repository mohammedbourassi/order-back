import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestCardsComponent } from './request-cards.component';

describe('RequestCardsComponent', () => {
  let component: RequestCardsComponent;
  let fixture: ComponentFixture<RequestCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestCardsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
