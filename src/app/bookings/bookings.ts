import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IBooking } from './bookings.model';
import { BookingService } from './booking.service';
import { BookingRating } from '../booking-rating/booking-rating';

@Component({
  selector: 'app-bookings',
  imports: [FormsModule, CommonModule, RouterLink, BookingRating],
  templateUrl: './bookings.html',
  styleUrl: './bookings.css'
})
export class Bookings implements OnInit{
  _searchTerm:string = "";
  searchedcitys:IBooking[];
  imgHeight = 100;
  imgWidth = 200;
  imgBorder = 10;
  cities:IBooking[]=[];
  title:string="";

  //Getter/Setter
  get searchTerm():string{
    return this._searchTerm;
  }
  set searchTerm(value:string){
      this._searchTerm = value;
      console.log(this.searchedcitys);
      this.searchedcitys = this.searchTerm ?
      this.performSearch(this._searchTerm):this.cities;

  }

  //depency Injection
constructor(private _cityservice:BookingService){
    this .cities=this._cityservice.getcitys();
    this.searchedcitys=this.cities;
    console.log("Here we will invoke DI for servies")
  }

  
  ngOnInit(): void {
  console.log("At the init phase now");
      }


  performSearch(searchby:string):IBooking[]{
  searchby=searchby.toLocaleLowerCase();
  // if(this.searchTerm) return this.cities;
  return this.cities.filter((city:IBooking)=>
  city.cityTitle.toLocaleLowerCase().indexOf(searchby)!==-1);
  }

check():void{
  console.log("Searching for : "+ this.searchTerm );
  
}


onRatingClicked(rate:string):void{
  this.title = rate;
  
}
toggleDescription(city: IBooking): void {
    city.showDescription = !city.showDescription;
  }
}
