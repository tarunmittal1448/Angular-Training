import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IBooking } from '../bookings/bookings.model';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../bookings/booking.service';

@Component({
  selector: 'app-city-edit',
  imports: [FormsModule, CommonModule],
  templateUrl: './city-edit.html',
  styleUrl: './city-edit.css'
})
export class CityEdit {
    id: number | undefined;
    city: IBooking ;

    constructor(private router: Router, private aroute: ActivatedRoute, private cityService: BookingService) {

  }

  // for changs there is snapchat

  // this id in the quotes is from the path in app.routes


  ngOnInit(): void {
    this.id = Number(this.aroute.snapshot.paramMap.get('id'));
    this.city=this.cityService.getCityById(this.id);
  }
  
  onSave(){
    if(this.city){
      this.cityService.updateCity(this.city);
    }
    
     this.router.navigate(['/booking']);
  }
}
