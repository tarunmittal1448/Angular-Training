import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Bookings } from './bookings/bookings';
import { AboutUsComponent } from './about/about';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { CityDetails } from './city-details/city-details';
import { CityEdit } from './city-edit/city-edit';
import { AddCity } from './add-city/add-city';

export const routes: Routes = [
    {path:'', component: Home},
    {path:'booking', component: Bookings},
    {path:'city/:id', component: CityDetails},
    {path:'edit/:id', component: CityEdit},
    {path:'add', component: AddCity},
    {path:'add/:id', component: AddCity},
    {path:'about', component: AboutUsComponent},
    {path:'contact', component: Contact},
    {path:'**', component: Navbar, pathMatch:"full"}
];
