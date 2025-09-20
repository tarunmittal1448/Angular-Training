import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
// ngOnInit(): void {
//  console.log()
// }
user = new User();

save(userform:NgForm)
{
  console.log(userform.dirty);
  console.log(userform.form);
  console.log(userform.valid);
  
  console.log("Saved info " + JSON.stringify(userform.value))
}
}