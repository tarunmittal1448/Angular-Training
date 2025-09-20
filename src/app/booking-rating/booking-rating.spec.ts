import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingRating } from './booking-rating';

describe('BookingRating', () => {
  let component: BookingRating;
  let fixture: ComponentFixture<BookingRating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingRating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingRating);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
