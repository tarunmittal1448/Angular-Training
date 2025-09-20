import { Component, OnInit } from '@angular/core';
import { IBooking } from '../bookings/bookings.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookingService } from '../bookings/booking.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-city-details',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './city-details.html',
  styleUrl: './city-details.css'
})
export class CityDetails implements OnInit {
  id: number | undefined;
  city: IBooking | undefined;

  // dependency injection

  // router is used for navigation bar

  // route is have link etc

  constructor(private router: Router, private aroute: ActivatedRoute, private cityService: BookingService) {

  }

  // for changs there is snapchat

  // this id in the quotes is from the path in app.routes

  ngOnInit(): void {
    this.id = Number(this.aroute.snapshot.paramMap.get('id'));
    this.city = this.cityService.getCityById(this.id);
  }


  onEdit() {
    this.router.navigate(["/booking"]);
  }

  deleteCity(i: number) {
    this.cityService.deleteCity(i);

    this.router.navigate(['/booking']);
  }

}
