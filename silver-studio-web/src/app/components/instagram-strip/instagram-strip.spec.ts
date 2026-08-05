import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstagramStrip } from './instagram-strip';

describe('InstagramStrip', () => {
  let component: InstagramStrip;
  let fixture: ComponentFixture<InstagramStrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstagramStrip],
    }).compileComponents();

    fixture = TestBed.createComponent(InstagramStrip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
