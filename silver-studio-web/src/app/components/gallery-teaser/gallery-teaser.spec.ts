import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryTeaser } from './gallery-teaser';

describe('GalleryTeaser', () => {
  let component: GalleryTeaser;
  let fixture: ComponentFixture<GalleryTeaser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleryTeaser],
    }).compileComponents();

    fixture = TestBed.createComponent(GalleryTeaser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
