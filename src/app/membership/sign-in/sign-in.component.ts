import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export class Credential  {
  constructor(public  email:string,public  password:string){  }
}

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.css'
})
export class SignInComponent {

  isValidUser:boolean=false;
  user: Credential=new Credential("vijay@gmail.com","seed");
  
 
  //Constructor 
  constructor(private svc:AuthService,private router: Router) {    }  //DI

 

 onSubmit(form: any): void {
  const result = this.svc.validate(form.userEmail, form.userPassword);

  if (result.success) {
    // Store login flag
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('loggedUser', form.userEmail);

    // Already stored role inside service
    console.log(`Logged in as: ${result.role}`);
    this.router.navigate(['/productlist']);
  } 
  else {
    console.log("Invalid User!");
    alert('Invalid username or password');
  }
}

  goToRegister()
  {
    this.router.navigate(['/register']);

  }
}