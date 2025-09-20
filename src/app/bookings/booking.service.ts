import { Injectable } from "@angular/core";
import { IBooking } from "./bookings.model";

@Injectable({
  providedIn:"root"
})

export class BookingService {
  cities:IBooking[] = [
    {
      "cityID": 1,
      "cityTitle": "Los Angeles",
      "cityDescription": "Known as the “Entertainment Capital of the World,” Los Angeles is the second-largest city in the United States and a hub for the film and television industries. It is also known for its beaches, theme parks, and diverse cuisine.",
      "cityPrice": 4000,
      "cityRating": 3,
      "cityImages": "https://exploreamericanstreets.com/wp-content/uploads/2025/02/Famous-and-Popular-Streets-in-Los-Angeles.jpg",
      "showDescription": false
    },
    {
      "cityID": 2,
      "cityTitle": "Mexico",
      "cityDescription": "Known for its rich Native American and Spanish colonial history, Santa Fe is a small city with a unique cultural identity. It is home to numerous museums, art galleries, and historic landmarks, including the Palace of the Governors and the Cathedral Basilica of St. Francis of Assisi.",
      "cityPrice": 3000,
      "cityRating": 4,
      "cityImages": "https://tse4.mm.bing.net/th/id/OIP.aB5FoWkofBQj_-gZYnwjZgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      "showDescription": false
    },
    {
      "cityID": 3,
      "cityTitle": "Los Angeles",
      "cityDescription": "Known as the “Entertainment Capital of the World,” Los Angeles is the second-largest city in the United States and a hub for the film and television industries. It is also known for its beaches, theme parks, and diverse cuisine.",
      "cityPrice": 4000,
      "cityRating": 2,
      "cityImages": "https://exploreamericanstreets.com/wp-content/uploads/2025/02/Famous-and-Popular-Streets-in-Los-Angeles.jpg",
      "showDescription": false
    },
    {
      "cityID": 4,
      "cityTitle": "Mexico",
      "cityDescription": "Known for its rich Native American and Spanish colonial history, Santa Fe is a small city with a unique cultural identity. It is home to numerous museums, art galleries, and historic landmarks, including the Palace of the Governors and the Cathedral Basilica of St. Francis of Assisi.",
      "cityPrice": 3000,
      "cityRating": 1,
      "cityImages": "https://tse4.mm.bing.net/th/id/OIP.aB5FoWkofBQj_-gZYnwjZgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      "showDescription": false
    }
  ]

  getcitys() {
    return this.cities;
  }

  // city details page

  getCityById(id:number){
    const city = this.cities.find(
      city=>city.cityID==id
    )
    return city;
  }
  updateCity(city:IBooking){
    const cityIdx = this.cities.findIndex(x=>x.cityID==city.cityID);
    if(cityIdx != null && cityIdx != undefined)
    {
        this.cities[cityIdx] = city;
    }
  }
  addingCity(city:IBooking){
    city.cityID=this.generateUniqueId();
    city.showDescription = false;
    this.cities.push(city);
  }
  private generateUniqueId():number{
    return Math.floor(Math.random()*100000);
  }

  deleteCity(i:number){
    if(i>=0 && i<this.cities.length){
      this.cities.splice(i, 1);
    }
  }
}