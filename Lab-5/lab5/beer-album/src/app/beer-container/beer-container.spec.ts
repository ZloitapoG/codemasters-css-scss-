import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeerContainer } from './beer-container';

describe('BeerContainer', () => {
  let component: BeerContainer;
  let fixture: ComponentFixture<BeerContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeerContainer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeerContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
