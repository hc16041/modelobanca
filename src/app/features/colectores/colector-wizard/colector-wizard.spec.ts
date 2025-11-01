import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColectorWizard } from './colector-wizard';

describe('ColectorWizard', () => {
  let component: ColectorWizard;
  let fixture: ComponentFixture<ColectorWizard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColectorWizard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColectorWizard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
