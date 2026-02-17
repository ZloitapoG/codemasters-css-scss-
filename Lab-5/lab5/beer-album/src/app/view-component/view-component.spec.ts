import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WiewComponent } from './view-component';

describe('WiewComponent', () => {
  let component: WiewComponent;
  let fixture: ComponentFixture<WiewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WiewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WiewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
