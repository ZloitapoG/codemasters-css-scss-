import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogNewPrice } from './dialog-new-price';

describe('DialogNewPrice', () => {
  let component: DialogNewPrice;
  let fixture: ComponentFixture<DialogNewPrice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogNewPrice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogNewPrice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
