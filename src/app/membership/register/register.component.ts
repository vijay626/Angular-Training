import { Component } from '@angular/core';
import { Customer } from '../models/customer';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
    isLoggedIn = false;
  submitted = false;
  locations = ['Pune','Mumbai','Delhi','Bangalore','Nashik','Chennai'];
  memberShips = [
                 {value:'G',display:'Gold'},
                 {value:'S',display:'Silver'},
                 {value:'P',display:'Platinum'}
  ];
 
  social =[
             {value:'T',display:'Twitter'},
             {value:'F',display:'Facebook'},
             {value:'B',display:'Blog'},
             {value:'I',display:'Instagram'},
             {value:'L',display:'LinkedIn'}
  ];
 
 
  socialStatus = ['T', 'B'];


  model=new Customer('Ravi','Tambade','ravi.tambade@transflower.in',9881735801,28,
                     new Date(1975,18,8),this.locations[0],
                     this.memberShips[1].value,
                     false,this.socialStatus);
  
   constructor(private router: Router) {
     this.router.events.subscribe(event => {
       if (event instanceof NavigationEnd) {
         this.checkLoginStatus(); // re-check after every navigation
       }
     });
   }
 ngOnInit(): void {
    this.checkLoginStatus();

    // Listen for storage change events (across tabs)
    window.addEventListener('storage', () => this.checkLoginStatus());
  }
  checkLoginStatus(): void {
    // Always read from localStorage (persistent)
    const status = localStorage.getItem('isLoggedIn');
    this.isLoggedIn = status === 'true';
  }
  onSubmit(form: any): void {
       this.submitted=true;
       localStorage.setItem('isLoggedIn', 'true');
       this.router.navigate(['/login']);
  }
 
  showCustomer(form:any){
         return form && form.controls['firstName'] && form.controls['firstName'].value;
  }
 
  showFormControls(form:any){
     return form && form.controls['firstName'] && form.controls['firstName'].value;
  }


}
