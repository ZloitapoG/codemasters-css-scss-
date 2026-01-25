import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderImg } from './header-img';

describe('HeaderImg', () => {
  let component: HeaderImg;
  let fixture: ComponentFixture<HeaderImg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderImg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderImg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
