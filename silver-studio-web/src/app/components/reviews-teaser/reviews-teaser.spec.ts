import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewsTeaser } from './reviews-teaser';

describe('ReviewsTeaser', () => {
  let component: ReviewsTeaser;
  let fixture: ComponentFixture<ReviewsTeaser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewsTeaser],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewsTeaser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
