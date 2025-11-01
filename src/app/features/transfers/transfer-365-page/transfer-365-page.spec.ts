import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Transfer365Page } from './transfer-365-page';

describe('Transfer365Page', () => {
  let component: Transfer365Page;
  let fixture: ComponentFixture<Transfer365Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Transfer365Page]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Transfer365Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
