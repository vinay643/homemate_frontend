import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html'
})
export class Signup {
  name = '';
  phone = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    if (!this.name || !this.phone || !this.email || !this.password) {
      Swal.fire('Error', 'Please fill all fields', 'warning');
      return;
    }

    this.http.post('http://localhost:8080/users/signup', {
      name: this.name,
      phone: this.phone,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        Swal.fire('Success!', 'Registration completed', 'success')
          .then(() => this.router.navigate(['/']));
      },
      error: () => {
        Swal.fire('Error', 'Registration failed', 'error');
      }
    });
  }

  isPhoneValid(): boolean {
    const phoneDigits = this.phone ? this.phone.replace(/\D/g, '') : '';
    return /^\d{10,15}$/.test(phoneDigits);
  }

  isEmailValid(): boolean {
    if (!this.email) return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(this.email);
  }

  isPasswordValid(): boolean {
    return !!this.password && this.password.length >= 6;
  }
}

