import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from '../navbar/navbar';
 
@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterModule,Navbar],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutUsComponent implements OnInit {
 
  pageTitle: string = 'Discover the World with Travel Life';
  companyName: string = 'Travel Life';
  foundingYear: number = 2005;
 
  constructor() { }
 
  ngOnInit(): void {
   
  }
 
}
 