import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeerCardInfo } from './beer-card-info';

describe('BeerCardInfo', () => {
  let component: BeerCardInfo;
  let fixture: ComponentFixture<BeerCardInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeerCardInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeerCardInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
