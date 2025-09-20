// contact.ts
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';
 
 
interface ContactData {
  name: string;
  email: string;
  serviceFeedback: string;
}
 
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule,Navbar],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnInit {
  contact: ContactData = {
    name: '',
    email: '',
    serviceFeedback: ''
  };
 
  ngOnInit(): void {
    // const savedContactData = localStorage.getItem('contactFormData');
    // if (savedContactData) {
    //   try {
    //     this.contact = JSON.parse(savedContactData);
    //   } catch (e) {
    //     localStorage.removeItem('contactFormData');
    //   }
    // }
  }
 
  onSubmit(form: NgForm): void {
    if (form.valid) {
      console.log('Contact Form Submitted!', this.contact);
     
      localStorage.setItem('contactFormData', JSON.stringify(this.contact));
     
      alert('Your feedback has been submitted and saved locally!');
      form.resetForm();
     
    } else {
      alert('Please fill out all required fields correctly.');
      form.control.markAllAsTouched();
    }
  }
}
 