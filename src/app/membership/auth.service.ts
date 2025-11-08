import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class AuthService {
  status:boolean=false;

  validate(user: string, password: string): { success: boolean; role?: string } {
  // Admin credentials
  if (user === 'vijay@gmail.com' && password === 'seed') {
    console.log('Admin login successful');
    this.status = true;
    localStorage.setItem('username', user);
    localStorage.setItem('role', 'admin');
    return { success: true, role: 'admin' };
  }

  // Regular user credentials
  else if (user === 'user@gmail.com' && password === '1234') {
    console.log('User login successful');
    this.status = true;
    localStorage.setItem('username', user);
    localStorage.setItem('role', 'user');
    return { success: true, role: 'user' };
  }

  // Invalid credentials
  else {
    console.log('Invalid user');
    this.status = false;
    return { success: false };
  }
}
// ✅ Helper 1: check login status
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  // ✅ Helper 2: check if admin
  isAdmin(): boolean {
    return this.isLoggedIn() && localStorage.getItem('role') === 'admin';
  }

  // ✅ Optional: logout cleanup
  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('loggedUser');
    this.status = false;
  }



 getUser(): any {   return localStorage.getItem('username'); }
 
}