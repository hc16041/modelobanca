import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransferInternalPage } from './transfer-internal-page';

describe('TransferInternalPage', () => {
  let component: TransferInternalPage;
  let fixture: ComponentFixture<TransferInternalPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferInternalPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransferInternalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
