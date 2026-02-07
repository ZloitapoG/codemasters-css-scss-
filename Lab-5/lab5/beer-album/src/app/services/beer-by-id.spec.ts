import { TestBed } from '@angular/core/testing';

import { BeerById } from './beer-by-id';

describe('BeerById', () => {
  let service: BeerById;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BeerById);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
