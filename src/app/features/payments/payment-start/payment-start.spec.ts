import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentStart } from './payment-start';

describe('PaymentStart', () => {
  let component: PaymentStart;
  let fixture: ComponentFixture<PaymentStart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentStart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentStart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
