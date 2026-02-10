import { TestBed } from '@angular/core/testing';

import { Addition } from './addition';

describe('Addition', () => {
  let service: Addition;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Addition);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
