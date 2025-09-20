import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-booking-rating',
  imports: [FontAwesomeModule],
  templateUrl: './booking-rating.html',
  styleUrl: './booking-rating.css'
})
export class BookingRating {
  faStar=faStar;
  @Input() rating:number=0;
  starWidth:number=0;
  @Output() ratingClicked:EventEmitter<string>= new EventEmitter<string>();
  
  ngOnChanges():void{
    this.starWidth=this.rating * 95/5;
    console.log("At on changes");
  }
  
  onClick():void{
    this.ratingClicked.emit(`The Rating clicked ${this.rating} is clicked!`);
  }
}
