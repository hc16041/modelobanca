import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepSelect } from './step-select';

describe('StepSelect', () => {
  let component: StepSelect;
  let fixture: ComponentFixture<StepSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepSelect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepSelect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
