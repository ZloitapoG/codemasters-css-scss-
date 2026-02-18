import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogAge18 } from './dialog-age18';

describe('DialogAge18', () => {
  let component: DialogAge18;
  let fixture: ComponentFixture<DialogAge18>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogAge18]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogAge18);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
