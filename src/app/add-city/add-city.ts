import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IBooking } from '../bookings/bookings.model';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../bookings/booking.service';

@Component({
  selector: 'app-add-city',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-city.html',
  styleUrl: './add-city.css'
})
export class AddCity {
  id: number | undefined;
  city: IBooking = {
    cityID:0,
    cityTitle:'',
    cityDescription:'',
    cityPrice:0,
    cityRating:0,
    cityImages:'',
    showDescription:false
  };

    constructor(private router: Router, private aroute: ActivatedRoute, private cityService: BookingService) {

  }

  // for changs there is snapchat

  // this id in the quotes is from the path in app.routes


  ngOnInit(): void {
    this.id = Number(this.aroute.snapshot.paramMap.get('id'));
    if(this.id){
      let exist = this.cityService.getCityById(this.id);
      if(exist){
        this.city={...exist};
      }
    }
  }
  
  onSaveCity(){
    if(this.id){
      this.cityService.updateCity(this.city);
    }
    else{
      this.cityService.addingCity(this.city);
    }
    
     this.router.navigate(['/booking']);
  }
}
