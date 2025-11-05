import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLoggedIn = false;
   userName: string | null = '';
  
constructor(private router: Router) {
  this.router.events.subscribe(event => {
    if (event instanceof NavigationEnd) {
      this.checkLoginStatus(); // re-check after every navigation
    }
  });
}

ngOnInit(): void {
    this.checkLoginStatus();
     this.userName = localStorage.getItem('loggedUser');

    // Listen for storage change events (across tabs)
    window.addEventListener('storage', () => this.checkLoginStatus());
  }
  checkLoginStatus(): void {
    // Always read from localStorage (persistent)
    const status = localStorage.getItem('isLoggedIn');
    this.isLoggedIn = status === 'true';
  }


  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loggedUser');
    this.isLoggedIn = false;
    alert('You have been logged out!');
    this.router.navigate(['/Home']);
  }
  goToRegister()
  {

    this.router.navigate(['/register']);
  }
goToShop()
{

  this.router.navigate(['/productlist']);
}



  goToLogin() {
    
    this.router.navigate(['/login']);
  }
  goAbout()
  {

    this.router.navigate(['/about']);
  }
  goContact()
  {
this.router.navigate(['/contact']);

  }
  goTocart()
  {
    this.router.navigate(['/cart']);
  }
   
}
