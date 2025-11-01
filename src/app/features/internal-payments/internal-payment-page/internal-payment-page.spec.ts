import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalPaymentPage } from './internal-payment-page';

describe('InternalPaymentPage', () => {
  let component: InternalPaymentPage;
  let fixture: ComponentFixture<InternalPaymentPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternalPaymentPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternalPaymentPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
