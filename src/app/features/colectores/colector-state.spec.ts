import { TestBed } from '@angular/core/testing';

import { ColectorState } from './colector-state';

describe('ColectorState', () => {
  let service: ColectorState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ColectorState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
