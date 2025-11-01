import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemesasPage } from './remesas-page';

describe('RemesasPage', () => {
  let component: RemesasPage;
  let fixture: ComponentFixture<RemesasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemesasPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemesasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
