import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html'
})
export class Login {

  phone: string = '';
  password: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    if (!this.phone || !this.password) {
      Swal.fire('Warning', 'Please enter both phone and password', 'warning');
      return;
    }

    this.http.post<any>('http://localhost:8080/users/login', {
      phone: this.phone,
      password: this.password
    }).subscribe({
      next: (res) => {
        // Store role and name
        localStorage.setItem('role', res.role);
        localStorage.setItem('name', res.name);

        Swal.fire('Success', 'Logged in successfully!', 'success');

        // Navigate based on role
        if (res.role === 'USER') {
          this.router.navigate(['/booking']);
        } else {
          this.router.navigate(['/add-service']);
        }
      },
      error: (err) => {
        Swal.fire('Error', 'Invalid phone or password', 'error');
      }
    });
  }
}
