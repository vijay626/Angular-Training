import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  contact = {
    name: '',
    email: '',
    message: ''
  };
  constructor(private router: Router) {}
ngOnInit() {
    
  }

  submitContact() {
    alert(`Thanks ${this.contact.name}! Your message has been sent successfully.`);
    this.contact = { name: '', email: '', message: '' };
  }
}
