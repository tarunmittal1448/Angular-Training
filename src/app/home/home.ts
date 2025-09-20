import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  cities = [
    {
      "Title": "Greece",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["image_1.jpg"]
    },
    {
      "Title": "New York City",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["https://static.vecteezy.com/system/resources/previews/028/850/375/non_2x/statue-of-liberty-on-the-island-view-from-above-a-symbol-of-the-freedom-and-independence-of-the-american-people-ai-generated-free-photo.jpg"]
    },
    {
      "Title": "Mexico",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["image_2.jpg"]
    },
    {
      "Title": "Los Angeles",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["image_3.jpg"]
    },
    {
      "Title": "San Andreas",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["https://exploreamericanstreets.com/wp-content/uploads/2025/02/Famous-and-Popular-Streets-in-Los-Angeles.jpg"]
    },
    {
      "Title": "France",
      "Description": "Global Influence: Historically, France has played a significant role in international affairs and is considered one of the most important countries in the Western world",
      "Ratings": 3,
      "Images": ["https://tse4.mm.bing.net/th/id/OIP.aB5FoWkofBQj_-gZYnwjZgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"]
    },
    
  ]
}
